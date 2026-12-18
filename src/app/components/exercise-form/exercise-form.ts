import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { Measure } from '../../models/exercise';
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

  measures: Measure[] = ['REPS', 'DURATION', 'BOTH'];

  // Les mêmes id que dans la table muscle_group du back
  muscleGroups = [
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

  // Ajoute le groupe s'il n'est pas choisi, sinon l'enlève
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
