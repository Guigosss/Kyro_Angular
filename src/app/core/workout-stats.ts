import { ExerciseWorkoutResponse } from '../models/exercise-workout';
import { WorkoutSetResponse } from '../models/workout-set';

export function getSets(exercises: ExerciseWorkoutResponse[]): WorkoutSetResponse[] {
  return exercises.flatMap((exercise) => exercise.sets);
}

export function getVolume(exercises: ExerciseWorkoutResponse[]): number {
  let total = 0;
  for (const set of getSets(exercises)) {
    total += (set.weight ?? 0) * (set.reps ?? 0);
  }
  return total;
}
