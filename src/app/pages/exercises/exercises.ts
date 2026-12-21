import { Component, effect, ElementRef, inject, OnInit, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ConfirmDialog } from '../../components/confirm-dialog/confirm-dialog';
import { ExerciseForm } from '../../components/exercise-form/exercise-form';
import { Pagination } from '../../components/pagination/pagination';
import { LanguageService } from '../../core/i18n/language';
import { getSets } from '../../core/workout-stats';
import {
  ExerciseResponse,
  Measure,
  MEASURES,
  MUSCLE_COLORS,
  MUSCLE_GROUPS,
} from '../../models/exercise';
import { WorkoutSessionResponse } from '../../models/workout-session';
import { ToDayLabelPipe } from '../../pipes/to-day-label-pipe';
import { ExerciseService } from '../../services/exercise.service';
import { WorkoutSessionService } from '../../services/workout-session.service';

type EditField = 'name' | 'groups' | 'measure';

@Component({
  imports: [FormsModule, TranslocoPipe, ToDayLabelPipe, ExerciseForm, ConfirmDialog, Pagination],
  selector: 'app-exercises',
  templateUrl: './exercises.html',
})
export class Exercises implements OnInit {
  private readonly _exerciseService = inject(ExerciseService);
  private readonly _workoutSessionService = inject(WorkoutSessionService);
  private readonly _transloco = inject(TranslocoService);

  language = inject(LanguageService);

  exercises = signal<ExerciseResponse[]>([]);
  sessions = signal<WorkoutSessionResponse[]>([]);
  pageNumber = signal(0);
  showForm = signal(false);

  //- Cell being edited: the exercise and the column, null when there is none
  editId = signal<number | null>(null);
  editField = signal<EditField>('name');
  editName = signal('');
  editMeasure = signal<Measure>('REPS');
  editGroups = signal<string[]>([]);
  errorMessage = signal('');

  //- Exercise waiting for the confirmation, null when the dialog is closed
  exerciseToDelete = signal<ExerciseResponse | null>(null);

  measures = MEASURES;
  muscleGroups = MUSCLE_GROUPS;

  pageSize = 10;

  colors = MUSCLE_COLORS;

  //- Give the focus to the input as soon as it appears
  private readonly _editInput = viewChild<ElementRef<HTMLElement>>('editInput');

  constructor() {
    effect(() => this._editInput()?.nativeElement.focus());
  }

  ngOnInit() {
    this.loadExercises();

    this._workoutSessionService.findAll().subscribe((page) => {
      this.sessions.set(page.content.sort((a, b) => b.date.localeCompare(a.date)));
    });
  }

  loadExercises() {
    this._exerciseService.findAll().subscribe((page) => {
      this.exercises.set(page.content);
    });
  }

  handleCreated() {
    this.showForm.set(false);
    this.loadExercises();
  }

  isEditing(id: number, field: EditField) {
    return this.editId() === id && this.editField() === field;
  }

  //- Copy the values of the exercise, then open the clicked cell
  startEdit(exercise: ExerciseResponse, field: EditField) {
    this.errorMessage.set('');
    this.editName.set(exercise.name);
    this.editMeasure.set(exercise.measure);
    this.editGroups.set(exercise.muscleGroups);
    this.editField.set(field);
    this.editId.set(exercise.id);
  }

  cancelEdit() {
    this.editId.set(null);
  }

  toggleGroup(name: string) {
    if (this.editGroups().includes(name)) {
      this.editGroups.update((groups) => groups.filter((group) => group !== name));
    } else {
      this.editGroups.update((groups) => [...groups, name]);
    }
  }

  saveEdit() {
    const id = this.editId();
    //- Already saved or cancelled
    if (id === null) return;

    this.editId.set(null);

    const name = this.editName().trim();
    if (!name) return;

    const measure = this.editMeasure();
    const groups = this.muscleGroups.filter((group) => this.editGroups().includes(group.name));

    //- Show the new values right away
    const muscleGroups = groups.map((group) => group.name).sort();
    this.exercises.update((list) =>
      list.map((e) => (e.id === id ? { ...e, name, measure, muscleGroups } : e)),
    );

    //- The API wants the ids of the groups, not their names
    const muscleGroupIds = groups.map((group) => group.id);
    this._exerciseService.update(id, { name, muscleGroupIds, measure }).subscribe({
      error: () => {
        this.errorMessage.set('exercises.errorSave');
        this.loadExercises();
      },
    });
  }

  deleteExercise(id: number) {
    this.errorMessage.set('');
    this.exerciseToDelete.set(null);

    this._exerciseService.delete(id).subscribe({
      next: () => {
        this.exercises.update((list) => list.filter((e) => e.id !== id));
        //- The last page can disappear with its last exercise
        this.pageNumber.update((page) => Math.max(0, Math.min(page, this.totalPages() - 1)));
      },
      error: () => this.errorMessage.set('exercises.errorDelete'),
    });
  }

  lastDate(id: number) {
    const session = this.sessions().find((s) => s.exercises.some((e) => e.exerciseId === id));
    return session?.date;
  }

  exerciseSets(id: number) {
    const exercises = this.sessions().flatMap((session) => session.exercises);
    return getSets(exercises.filter((exercise) => exercise.exerciseId === id));
  }

  maxWeight(id: number) {
    return Math.max(0, ...this.exerciseSets(id).map((set) => set.weight ?? 0));
  }

  sortedExercises() {
    return [...this.exercises()].sort((a, b) =>
      this._transloco.translate(a.name).localeCompare(this._transloco.translate(b.name)),
    );
  }

  pageExercises() {
    const start = this.pageNumber() * this.pageSize;
    return this.sortedExercises().slice(start, start + this.pageSize);
  }

  totalPages() {
    return Math.ceil(this.exercises().length / this.pageSize);
  }
}
