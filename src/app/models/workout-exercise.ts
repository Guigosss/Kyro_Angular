import { WritableSignal } from '@angular/core';
import { Measure } from './exercise';

export interface WorkoutSet {
  weight: WritableSignal<number>;
  reps: WritableSignal<number>;
  durationSeconds: WritableSignal<number>;
  done: WritableSignal<boolean>;
}

export interface WorkoutExercise {
  id: number;
  name: string;
  measure: Measure;
  sets: WritableSignal<WorkoutSet[]>;
}
