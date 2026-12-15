export interface WorkoutSetRequestDto {
  weight: number;
  reps: number;
}

export interface ExerciseWorkoutRequestDto {
  exerciseId: number;
  sets: WorkoutSetRequestDto[];
}

export interface WorkoutSessionRequestDto {
  name: string;
  date: string;
  notes: string;
  exercises: ExerciseWorkoutRequestDto[];
}
