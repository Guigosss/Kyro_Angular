import { Component } from '@angular/core';
import { WorkoutHeader } from '../../components/workout-header/workout-header';
import { WorkoutExercises } from '../../components/workout-exercises/workout-exercises';
import { RestTimer } from '../../components/rest-timer/rest-timer';
import { WorkoutSummary } from '../../components/workout-summary/workout-summary';

@Component({
  imports: [WorkoutHeader, WorkoutExercises, RestTimer, WorkoutSummary],
  selector: 'app-new-workout',
  styleUrl: './new-workout.scss',
  templateUrl: './new-workout.html',
})
export class NewWorkout {}
