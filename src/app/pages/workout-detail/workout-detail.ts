import { DecimalPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageService } from '../../core/i18n/language';
import { getSets, getVolume } from '../../core/workout-stats';
import { ExerciseResponse } from '../../models/exercise';
import { ExerciseWorkoutResponse } from '../../models/exercise-workout';
import { WorkoutSessionResponse } from '../../models/workout-session';
import { ToDayLabelPipe } from '../../pipes/to-day-label-pipe';
import { ExerciseService } from '../../services/exercise.service';
import { RoutineService } from '../../services/routine.service';
import { WorkoutSessionService } from '../../services/workout-session.service';

@Component({
  imports: [DecimalPipe, TranslocoPipe, ToDayLabelPipe, RouterLink],
  selector: 'app-workout-detail',
  templateUrl: './workout-detail.html',
})
export class WorkoutDetail implements OnInit {
  private readonly _route = inject(ActivatedRoute);
  private readonly _router = inject(Router);
  private readonly _workoutSessionService = inject(WorkoutSessionService);
  private readonly _exerciseService = inject(ExerciseService);
  private readonly _routineService = inject(RoutineService);

  language = inject(LanguageService);

  session = signal<WorkoutSessionResponse | null>(null);
  allExercises = signal<ExerciseResponse[]>([]);
  errorMessage = signal('');

  ngOnInit() {
    const id = Number(this._route.snapshot.params['id']);

    this._workoutSessionService.findById(id).subscribe((session) => this.session.set(session));

    //- Needed to know the muscle groups of each exercise
    this._exerciseService.findAll().subscribe((page) => {
      this.allExercises.set(page.content);
    });
  }

  duration(session: WorkoutSessionResponse) {
    const seconds = session.durationSeconds ?? 0;
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    if (hours > 0) {
      return hours + ' h ' + String(minutes).padStart(2, '0');
    }
    return minutes + ' min';
  }

  //- 90 -> "1 min 30 s"
  setDuration(total: number) {
    const minutes = Math.floor(total / 60);
    const seconds = total % 60;

    if (minutes === 0) return seconds + ' s';
    if (seconds === 0) return minutes + ' min';
    return minutes + ' min ' + seconds + ' s';
  }

  countSets(session: WorkoutSessionResponse) {
    return getSets(session.exercises).length;
  }

  exerciseVolume(exercise: ExerciseWorkoutResponse) {
    return getVolume([exercise]);
  }

  volume(session: WorkoutSessionResponse) {
    return getVolume(session.exercises);
  }

  muscleGroups(exerciseId: number) {
    return this.allExercises().find((e) => e.id === exerciseId)?.muscleGroups ?? [];
  }

  //- Number of sets per muscle group, the biggest first
  muscles(session: WorkoutSessionResponse) {
    const counts: Record<string, number> = {};

    for (const exercise of session.exercises) {
      for (const group of this.muscleGroups(exercise.exerciseId)) {
        counts[group] = (counts[group] ?? 0) + exercise.sets.length;
      }
    }

    return Object.entries(counts)
      .map(([name, sets]) => ({ name, sets }))
      .sort((a, b) => b.sets - a.sets);
  }

  //- Width of the bar, in % of the most worked muscle
  barWidth(sets: number, session: WorkoutSessionResponse) {
    const max = this.muscles(session)[0].sets;
    return (sets / max) * 100 + '%';
  }

  saveAsRoutine(session: WorkoutSessionResponse) {
    this.errorMessage.set('');

    const request = {
      name: session.nom,
      exerciseIds: session.exercises.map((exercise) => exercise.exerciseId),
    };

    this._routineService.create(request).subscribe({
      next: () => this._router.navigate(['/routines']),
      error: () => this.errorMessage.set('workoutDetail.errorRoutine'),
    });
  }
}
