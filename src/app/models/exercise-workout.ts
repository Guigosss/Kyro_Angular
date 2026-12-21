import { Measure } from './exercise';
import { WorkoutSetRequest, WorkoutSetResponse } from './workout-set';

export interface ExerciseWorkoutRequest {
  exerciseId: number;
  sets: WorkoutSetRequest[];
}

export interface ExerciseWorkoutResponse {
  exerciseId: number;
  exerciseName: string;
  measure: Measure;
  sets: WorkoutSetResponse[];
}
