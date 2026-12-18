import { Component, computed, inject, OnInit, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ExerciseResponse } from '../../models/exercise';
import { WorkoutExercise, WorkoutSet } from '../../models/workout-exercise';
import { ExerciseService } from '../../services/exercise.service';

@Component({
  imports: [FormsModule, TranslocoPipe],
  selector: 'app-workout-exercises',
  styleUrl: './workout-exercises.scss',
  templateUrl: './workout-exercises.html',
})
export class WorkoutExercises implements OnInit {
  private exerciseService = inject(ExerciseService);
  private transloco = inject(TranslocoService);

  allExercises = signal<ExerciseResponse[]>([]);
  exercises = signal<WorkoutExercise[]>([]);
  search = signal('');

  //- Search on the translated name, without the exercises already added, 6 results max
  results = computed(() => {
    const text = this.search().trim().toLowerCase();
    if (!text) return [];
    return this.allExercises()
      .filter((exercise) => !this.exercises().some((e) => e.id === exercise.id))
      .filter((exercise) => this.transloco.translate(exercise.name).toLowerCase().includes(text))
      .slice(0, 6);
  });

  startRest = output();

  ngOnInit() {
    this.exerciseService.findAll().subscribe((page) => {
      this.allExercises.set(page.content);
    });
  }

  addExercise(id: number) {
    const exercise = this.allExercises().find((e) => e.id === id);
    const alreadyAdded = this.exercises().some((e) => e.id === id);

    if (exercise && !alreadyAdded) {
      this.exercises.update((list) => [
        ...list,
        { id: exercise.id, name: exercise.name, sets: signal([this.createSet()]) },
      ]);
    }
    this.search.set('');
  }

  createSet(): WorkoutSet {
    return { weight: signal(0), reps: signal(0), done: signal(false) };
  }

  addSet(exercise: WorkoutExercise) {
    exercise.sets.update((sets) => [...sets, this.createSet()]);
  }

  removeSet(exercise: WorkoutExercise, setToRemove: WorkoutSet) {
    exercise.sets.update((sets) => sets.filter((set) => set !== setToRemove));
  }

  toggleDone(set: WorkoutSet) {
    set.done.update((done) => !done);

    if (set.done()) {
      this.startRest.emit();
    }
  }
}
