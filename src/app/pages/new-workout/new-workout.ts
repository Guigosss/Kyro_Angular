import { Component, inject, signal, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { WorkoutHeader } from '../../components/workout-header/workout-header';
import { WorkoutExercises } from '../../components/workout-exercises/workout-exercises';
import { RestTimer } from '../../components/rest-timer/rest-timer';
import { WorkoutSummary } from '../../components/workout-summary/workout-summary';
import { WorkoutNotes } from '../../components/workout-notes/workout-notes';
import { WorkoutSessionRequest } from '../../models/workout-session';
import { WorkoutSessionService } from '../../services/workout-session.service';

@Component({
  imports: [WorkoutHeader, WorkoutExercises, RestTimer, WorkoutSummary, WorkoutNotes, TranslocoPipe],
  selector: 'app-new-workout',
  styleUrl: './new-workout.scss',
  templateUrl: './new-workout.html',
})
export class NewWorkout {
  private readonly _workoutSessionService = inject(WorkoutSessionService);
  private readonly _router = inject(Router);

  //- Access to the child components to read their data
  private readonly _header = viewChild.required(WorkoutHeader);
  private readonly _workout = viewChild.required(WorkoutExercises);
  private readonly _notes = viewChild.required(WorkoutNotes);

  errorMessage = signal('');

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
          .map((set) => ({ weight: set.weight(), reps: set.reps() })),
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

    this._workoutSessionService.create(request).subscribe({
      next: () => this._router.navigate(['/workouts']),
      error: () => this.errorMessage.set('workout.errorSave'),
    });
  }
}
