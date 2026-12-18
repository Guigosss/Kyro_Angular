import { WorkoutSetRequest, WorkoutSetResponse } from './workout-set';

export interface ExerciseWorkoutRequest {
  exerciseId: number;
  sets: WorkoutSetRequest[];
}

export interface ExerciseWorkoutResponse {
  exerciseId: number;
  exerciseName: string;
  sets: WorkoutSetResponse[];
}
