import { ExerciseResponse } from './exercise';

export interface RoutineRequest {
  name: string;
  exerciseIds: number[];
}

export interface RoutineResponse {
  id: number;
  name: string;
  exercises: ExerciseResponse[];
}
