export type Measure = 'REPS' | 'DURATION' | 'BOTH';

export interface ExerciseRequest {
  name: string;
  muscleGroupIds: number[];
  measure: Measure;
}

export interface ExerciseResponse {
  id: number;
  name: string;
  muscleGroups: string[];
  personal: boolean;
  measure: Measure;
}
