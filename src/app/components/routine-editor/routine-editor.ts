import { Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { RoutineResponse } from '../../models/routine';
import { ExerciseResponse } from '../../models/exercise';
import { ExerciseService } from '../../services/exercise.service';
import { RoutineService } from '../../services/routine.service';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';
import { CdkDrag, CdkDragDrop, CdkDragHandle, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  imports: [FormsModule, TranslocoPipe, ConfirmDialog, CdkDropList, CdkDrag, CdkDragHandle],
  selector: 'app-routine-editor',
  styleUrl: './routine-editor.scss',
  templateUrl: './routine-editor.html',
})
export class RoutineEditor {
  private readonly _exerciseService = inject(ExerciseService);
  private readonly _routineService = inject(RoutineService);
  private readonly _transloco = inject(TranslocoService);

  routine = input<RoutineResponse | null>(null);
  saved = output<void>();

  name = signal('');
  exercises = signal<ExerciseResponse[]>([]);
  allExercises = signal<ExerciseResponse[]>([]);
  errorMessage = signal('');
  search = signal('');
  showConfirm = signal(false);

  //- Exercises not yet in the routine
  available = computed(() =>
    this.allExercises().filter((exercise) => !this.exercises().some((e) => e.id === exercise.id)),
  );

  //- Search on the translated name, 6 results max
  results = computed(() => {
    const text = this.search().trim().toLowerCase();
    if (!text) return [];
    return this.available()
      .filter((exercise) => this._transloco.translate(exercise.name).toLowerCase().includes(text))
      .slice(0, 6);
  });

  colors: Record<string, string> = {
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

  constructor() {
    this._exerciseService.findAll().subscribe((page) => this.allExercises.set(page.content));

    //- Fills the form each time another routine is selected
    effect(() => {
      const routine = this.routine();
      this.name.set(routine?.name ?? '');
      this.exercises.set(routine?.exercises ?? []);
      this.errorMessage.set('');
    });
  }

  add(id: number) {
    const exercise = this.allExercises().find((e) => e.id === id);
    if (exercise) {
      this.exercises.update((list) => [...list, exercise]);
    }
    this.search.set('');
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
