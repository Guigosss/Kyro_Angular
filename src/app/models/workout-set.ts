export interface WorkoutSetRequest {
  weight: number | null;
  reps: number | null;
  durationSeconds: number | null;
}

export interface WorkoutSetResponse {
  id: number;
  weight: number | null;
  reps: number | null;
  durationSeconds: number | null;
  orderIndex: number;
}
