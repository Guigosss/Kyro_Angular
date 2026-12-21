import { Component, inject, OnInit, signal, viewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { WorkoutHeader } from '../../components/workout-header/workout-header';
import { WorkoutExercises } from '../../components/workout-exercises/workout-exercises';
import { RestTimer } from '../../components/rest-timer/rest-timer';
import { WorkoutSummary } from '../../components/workout-summary/workout-summary';
import { WorkoutNotes } from '../../components/workout-notes/workout-notes';
import { Measure } from '../../models/exercise';
import { WorkoutSet } from '../../models/workout-exercise';
import { WorkoutSessionRequest } from '../../models/workout-session';
import { WorkoutSetRequest } from '../../models/workout-set';
import { WorkoutSessionService } from '../../services/workout-session.service';
import { RoutineService } from '../../services/routine.service';

@Component({
  imports: [
    WorkoutHeader,
    WorkoutExercises,
    RestTimer,
    WorkoutSummary,
    WorkoutNotes,
    TranslocoPipe,
  ],
  selector: 'app-new-workout',
  templateUrl: './new-workout.html',
})
export class NewWorkout implements OnInit {
  private readonly _workoutSessionService = inject(WorkoutSessionService);
  private readonly _router = inject(Router);
  private readonly _route = inject(ActivatedRoute);
  private readonly _routineService = inject(RoutineService);

  //- Access to the child components to read their data
  private readonly _header = viewChild.required(WorkoutHeader);
  private readonly _workout = viewChild.required(WorkoutExercises);
  private readonly _notes = viewChild.required(WorkoutNotes);

  errorMessage = signal('');

  //- Id of the session being edited (/workouts/12/edit), 0 for a new session
  editId = Number(this._route.snapshot.params['id'] ?? 0);

  ngOnInit() {
    const params = this._route.snapshot.queryParams;

    if (params['routine']) {
      this.loadRoutine(Number(params['routine']));
    }

    const sessionId = this.editId || Number(params['from'] ?? 0);
    if (sessionId) {
      this.loadSession(sessionId);
    }
  }

  loadRoutine(id: number) {
    this._routineService.findById(id).subscribe((routine) => {
      this._header().name.set(routine.name);
      this._workout().loadRoutine(routine.exercises);
    });
  }

  loadSession(id: number) {
    this._workoutSessionService.findById(id).subscribe((session) => {
      const header = this._header();
      header.name.set(session.nom);

      if (this.editId) {
        header.date.set(session.date);
        header.seconds.set(session.durationSeconds ?? 0);
        header.isRunning.set(false);
        this._notes().notes.set(session.notes);
      }

      this._workout().load(session.exercises, this.editId > 0);
    });
  }

  //- Send only the values that match the measure of the exercise, null for the others
  toSetRequest(set: WorkoutSet, measure: Measure): WorkoutSetRequest {
    return {
      weight: measure === 'REPS' ? set.weight() : null,
      reps: measure !== 'DURATION' ? set.reps() : null,
      durationSeconds: measure !== 'REPS' ? set.durationSeconds() : null,
    };
  }

  finish() {
    this.errorMessage.set('');
    const header = this._header();

    //- Only the validated sets, and only the exercises that have some
    const exercises = this._workout()
      .exercises()
      .map((exercise) => ({
        exerciseId: exercise.id,
        sets: exercise
          .sets()
          .filter((set) => set.done())
          .map((set) => this.toSetRequest(set, exercise.measure)),
      }))
      .filter((exercise) => exercise.sets.length > 0);

    if (!header.name().trim()) {
      this.errorMessage.set('workout.errorName');
      return;
    }
    if (exercises.length === 0) {
      this.errorMessage.set('workout.errorSets');
      return;
    }

    const request: WorkoutSessionRequest = {
      name: header.name(),
      date: header.date(),
      notes: this._notes().notes(),
      durationSeconds: header.seconds(),
      exercises,
    };

    const call = this.editId
      ? this._workoutSessionService.update(this.editId, request)
      : this._workoutSessionService.create(request);

    call.subscribe({
      next: () => this._router.navigate(this.editId ? ['/workouts', this.editId] : ['/workouts']),
      error: () => this.errorMessage.set('workout.errorSave'),
    });
  }
}
