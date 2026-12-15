import { WritableSignal } from '@angular/core';

export interface WorkoutSet {
  weight: WritableSignal<number>;
  reps: WritableSignal<number>;
  done: WritableSignal<boolean>;
}

export interface WorkoutExercise {
  id: number;
  name: string;
  sets: WritableSignal<WorkoutSet[]>;
}
