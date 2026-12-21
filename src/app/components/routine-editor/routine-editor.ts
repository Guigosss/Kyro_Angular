import { Component, effect, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { RoutineResponse } from '../../models/routine';
import { ExerciseResponse, MUSCLE_COLORS } from '../../models/exercise';
import { RoutineService } from '../../services/routine.service';
import { ExerciseSearch } from '../exercise-search/exercise-search';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
import {
  CdkDrag,
  CdkDragDrop,
  CdkDragHandle,
  CdkDropList,
  moveItemInArray,
} from '@angular/cdk/drag-drop';

@Component({
  imports: [
    FormsModule,
    RouterLink,
    TranslocoPipe,
    ConfirmDialog,
    ExerciseSearch,
    CdkDropList,
    CdkDrag,
    CdkDragHandle,
  ],
  selector: 'app-routine-editor',
  styleUrl: './routine-editor.scss',
  templateUrl: './routine-editor.html',
})
export class RoutineEditor {
  private readonly _routineService = inject(RoutineService);

  routine = input<RoutineResponse | null>(null);
  saved = output<void>();

  name = signal('');
  exercises = signal<ExerciseResponse[]>([]);
  errorMessage = signal('');
  showConfirm = signal(false);

  colors = MUSCLE_COLORS;

  constructor() {
    //- Fills the form each time another routine is selected
    effect(() => {
      const routine = this.routine();
      this.name.set(routine?.name ?? '');
      this.exercises.set(routine?.exercises ?? []);
      this.errorMessage.set('');
    });
  }

  add(exercise: ExerciseResponse) {
    this.exercises.update((list) => [...list, exercise]);
  }

  remove(id: number) {
    this.exercises.update((list) => list.filter((e) => e.id !== id));
  }

  save() {
    const request = { name: this.name(), exerciseIds: this.exercises().map((e) => e.id) };
    const routine = this.routine();
    const call = routine
      ? this._routineService.update(routine.id, request)
      : this._routineService.create(request);

    call.subscribe({
      next: () => this.saved.emit(),
      error: () => this.errorMessage.set('modal.error'),
    });
  }

  delete() {
    const routine = this.routine();
    if (!routine) return;

    this.showConfirm.set(false);
    this._routineService.delete(routine.id).subscribe({
      next: () => this.saved.emit(),
      error: () => this.errorMessage.set('modal.error'),
    });
  }

  drop(event: CdkDragDrop<ExerciseResponse[]>) {
    const list = [...this.exercises()];
    moveItemInArray(list, event.previousIndex, event.currentIndex);
    this.exercises.set(list);
  }
}
