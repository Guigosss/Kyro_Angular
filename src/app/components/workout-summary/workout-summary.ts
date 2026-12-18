import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { WorkoutExercise } from '../../models/workout-exercise';

@Component({
  imports: [DecimalPipe, TranslocoPipe],
  selector: 'app-workout-summary',
  templateUrl: './workout-summary.html',
})
export class WorkoutSummary {
  exercises = input.required<WorkoutExercise[]>();

  allSets() {
    return this.exercises().flatMap((exercise) => exercise.sets());
  }

  doneSets() {
    return this.allSets().filter((set) => set.done());
  }

  volume() {
    let total = 0;
    for (const set of this.doneSets()) {
      total += set.weight() * set.reps();
    }
    return total;
  }
}
