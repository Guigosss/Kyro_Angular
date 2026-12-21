import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { formatTime } from '../../core/format-time';
import { ExerciseResponse } from '../../models/exercise';
import { ExerciseWorkoutResponse } from '../../models/exercise-workout';
import { WorkoutExercise, WorkoutSet } from '../../models/workout-exercise';
import { ExerciseSearch } from '../exercise-search/exercise-search';

@Component({
  imports: [FormsModule, TranslocoPipe, ExerciseSearch],
  selector: 'app-workout-exercises',
  styleUrl: './workout-exercises.scss',
  templateUrl: './workout-exercises.html',
})
export class WorkoutExercises {
  editing = input(false);
  startRest = output();

  exercises = signal<WorkoutExercise[]>([]);

  formatTime = formatTime;

  addExercise(exercise: ExerciseResponse) {
    this.exercises.update((list) => [...list, this.createExercise(exercise)]);
  }

  removeExercise(exercise: WorkoutExercise) {
    this.exercises.update((list) => list.filter((e) => e.id !== exercise.id));
  }

  //- Fill the list with the exercises of a saved session (edit or repeat)
  load(exercises: ExerciseWorkoutResponse[], done: boolean) {
    this.exercises.set(
      exercises.map((exercise) => ({
        id: exercise.exerciseId,
        name: exercise.exerciseName,
        measure: exercise.measure,
        sets: signal(
          exercise.sets.map((set) => ({
            weight: signal(set.weight ?? 0),
            reps: signal(set.reps ?? 0),
            durationSeconds: signal(set.durationSeconds ?? 0),
            done: signal(done),
          })),
        ),
      })),
    );
  }

  //- Fill the list with the exercises of a routine, one empty set each
  loadRoutine(exercises: ExerciseResponse[]) {
    this.exercises.set(exercises.map((exercise) => this.createExercise(exercise)));
  }

  createExercise(exercise: ExerciseResponse): WorkoutExercise {
    return {
      id: exercise.id,
      name: exercise.name,
      measure: exercise.measure,
      sets: signal([this.createSet()]),
    };
  }

  createSet(): WorkoutSet {
    return {
      weight: signal(0),
      reps: signal(0),
      durationSeconds: signal(0),
      done: signal(false),
    };
  }

  //- "1:30" -> 90, and "30" -> 30 minutes
  changeDuration(set: WorkoutSet, input: HTMLInputElement) {
    const [minutes, seconds] = input.value.split(':');
    const total = (parseInt(minutes) || 0) * 60 + (parseInt(seconds) || 0);

    set.durationSeconds.set(Math.max(0, total));
    input.value = formatTime(set.durationSeconds());
  }

  addSet(exercise: WorkoutExercise) {
    exercise.sets.update((sets) => [...sets, this.createSet()]);
  }

  removeSet(exercise: WorkoutExercise, setToRemove: WorkoutSet) {
    exercise.sets.update((sets) => sets.filter((set) => set !== setToRemove));
  }

  toggleDone(set: WorkoutSet) {
    set.done.update((done) => !done);

    if (set.done()) {
      this.startRest.emit();
    }
  }
}
