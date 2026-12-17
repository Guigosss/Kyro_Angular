import { Component, inject, OnInit, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExerciseDto } from '../../models/exercise-dto';
import { WorkoutExercise, WorkoutSet } from '../../models/workout-exercise';
import { ExerciseService } from '../../services/exercise.service';

@Component({
  imports: [FormsModule],
  selector: 'app-workout-exercises',
  templateUrl: './workout-exercises.html',
})
export class WorkoutExercises implements OnInit {
  private exerciseService = inject(ExerciseService);

  allExercises = signal<ExerciseDto[]>([]);
  exercises = signal<WorkoutExercise[]>([]);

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
