import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [FormsModule, TranslocoPipe],
  selector: 'app-workout-notes',
  templateUrl: './workout-notes.html',
})
export class WorkoutNotes {
  //- Same limit as the back (@Size(max = 500))
  readonly maxLength = 500;

  notes = signal('');
}
