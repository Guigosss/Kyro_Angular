import { Component, inject, OnInit, signal } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ExerciseForm } from '../../components/exercise-form/exercise-form';
import { LanguageService } from '../../core/i18n/language';
import { ExerciseResponse } from '../../models/exercise';
import { WorkoutSessionResponse } from '../../models/workout-session';
import { ToDayLabelPipe } from '../../pipes/to-day-label-pipe';
import { ExerciseService } from '../../services/exercise.service';
import { WorkoutSessionService } from '../../services/workout-session.service';

@Component({
  imports: [TranslocoPipe, ToDayLabelPipe, ExerciseForm],
  selector: 'app-exercises',
  templateUrl: './exercises.html',
})
export class Exercises implements OnInit {
  private readonly _exerciseService = inject(ExerciseService);
  private readonly _workoutSessionService = inject(WorkoutSessionService);
  private readonly transloco = inject(TranslocoService);

  language = inject(LanguageService);

  exercises = signal<ExerciseResponse[]>([]);
  sessions = signal<WorkoutSessionResponse[]>([]);
  pageNumber = signal(0);
  showForm = signal(false);

  pageSize = 10;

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

  lastDate(id: number) {
    const session = this.sessions().find((s) => s.exercises.some((e) => e.exerciseId === id));
    return session?.date;
  }

  exerciseSets(id: number) {
    return this.sessions()
      .flatMap((session) => session.exercises)
      .filter((exercise) => exercise.exerciseId === id)
      .flatMap((exercise) => exercise.sets);
  }

  maxWeight(id: number) {
    return Math.max(0, ...this.exerciseSets(id).map((set) => set.weight ?? 0));
  }

  sortedExercises() {
    return [...this.exercises()].sort((a, b) =>
      this.transloco.translate(a.name).localeCompare(this.transloco.translate(b.name)),
    );
  }

  pageExercises() {
    const start = this.pageNumber() * this.pageSize;
    return this.sortedExercises().slice(start, start + this.pageSize);
  }

  totalPages() {
    return Math.ceil(this.exercises().length / this.pageSize);
  }

  previous() {
    this.pageNumber.update((page) => page - 1);
  }

  next() {
    this.pageNumber.update((page) => page + 1);
  }
}
