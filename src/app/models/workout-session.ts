import { ExerciseWorkoutRequest, ExerciseWorkoutResponse } from './exercise-workout';

export interface WorkoutSessionRequest {
  name: string;
  date: string;
  notes: string;
  durationSeconds: number;
  exercises: ExerciseWorkoutRequest[];
}

export interface WorkoutSessionResponse {
  id: number;
  nom: string;
  date: string;
  notes: string;
  durationSeconds: number | null;
  exercises: ExerciseWorkoutResponse[];
}
