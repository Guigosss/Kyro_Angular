export type Measure = 'REPS' | 'DURATION' | 'BOTH';

export const MEASURES: Measure[] = ['REPS', 'DURATION', 'BOTH'];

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

//- Same ids as in the muscle_group table of the API
export const MUSCLE_GROUPS = [
  { id: 1, name: 'Chest' },
  { id: 2, name: 'Back' },
  { id: 3, name: 'Biceps' },
  { id: 4, name: 'Triceps' },
  { id: 5, name: 'Shoulder' },
  { id: 6, name: 'Ischio' },
  { id: 7, name: 'Quadriceps' },
  { id: 8, name: 'Glutes' },
  { id: 9, name: 'Calves' },
];

export const MUSCLE_COLORS: Record<string, string> = {
  Chest: 'bg-red-100 text-red-700',
  Back: 'bg-violet-100 text-violet-700',
  Shoulder: 'bg-amber-100 text-amber-800',
  Biceps: 'bg-emerald-100 text-emerald-700',
  Triceps: 'bg-blue-100 text-blue-700',
  Quadriceps: 'bg-cyan-100 text-cyan-800',
  Ischio: 'bg-lime-100 text-lime-800',
  Glutes: 'bg-pink-100 text-pink-700',
  Calves: 'bg-stone-200 text-stone-700',
};
