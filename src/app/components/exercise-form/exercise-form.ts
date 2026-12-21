import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { Measure, MEASURES, MUSCLE_GROUPS } from '../../models/exercise';
import { ExerciseService } from '../../services/exercise.service';

@Component({
  imports: [FormsModule, TranslocoPipe],
  selector: 'app-exercise-form',
  templateUrl: './exercise-form.html',
})
export class ExerciseForm {
  private readonly _exerciseService = inject(ExerciseService);

  created = output();
  closed = output();

  name = signal('');
  measure = signal<Measure>('REPS');
  groupIds = signal<number[]>([]);
  errorMessage = signal('');

  measures = MEASURES;
  muscleGroups = MUSCLE_GROUPS;

  toggleGroup(id: number) {
    if (this.groupIds().includes(id)) {
      this.groupIds.update((ids) => ids.filter((groupId) => groupId !== id));
    } else {
      this.groupIds.update((ids) => [...ids, id]);
    }
  }

  submit() {
    this.errorMessage.set('');

    this._exerciseService
      .create({
        name: this.name().trim(),
        muscleGroupIds: this.groupIds(),
        measure: this.measure(),
      })
      .subscribe({
        next: () => this.created.emit(),
        error: () => this.errorMessage.set('modal.error'),
      });
  }
}
