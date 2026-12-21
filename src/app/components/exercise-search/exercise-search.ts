import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ExerciseResponse } from '../../models/exercise';
import { ExerciseService } from '../../services/exercise.service';

@Component({
  imports: [FormsModule, TranslocoPipe],
  selector: 'app-exercise-search',
  templateUrl: './exercise-search.html',
})
export class ExerciseSearch implements OnInit {
  private readonly _exerciseService = inject(ExerciseService);
  private readonly _transloco = inject(TranslocoService);

  alreadyAdded = input.required<{ id: number }[]>();
  selected = output<ExerciseResponse>();

  allExercises = signal<ExerciseResponse[]>([]);
  search = signal('');

  results = computed(() => {
    const text = this.search().trim().toLowerCase();
    if (!text) return [];

    return this.allExercises()
      .filter((exercise) => !this.alreadyAdded().some((e) => e.id === exercise.id))
      .filter((exercise) => this._transloco.translate(exercise.name).toLowerCase().includes(text))
      .slice(0, 6);
  });

  ngOnInit() {
    this._exerciseService.findAll().subscribe((page) => this.allExercises.set(page.content));
  }

  select(exercise: ExerciseResponse) {
    this.selected.emit(exercise);
    this.search.set('');
  }
}
