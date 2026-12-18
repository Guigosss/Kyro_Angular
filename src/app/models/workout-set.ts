export interface WorkoutSetRequest {
  weight: number;
  reps: number;
}

export interface WorkoutSetResponse {
  id: number;
  weight: number | null;
  reps: number | null;
  durationSeconds: number | null;
  orderIndex: number;
}
