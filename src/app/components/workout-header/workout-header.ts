import { Component, input, OnDestroy, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { formatTime } from '../../core/format-time';

@Component({
  imports: [FormsModule, RouterLink, TranslocoPipe],
  selector: 'app-workout-header',
  templateUrl: './workout-header.html',
})
export class WorkoutHeader implements OnDestroy {
  name = signal('');
  date = signal(new Date().toISOString().slice(0, 10));

  seconds = signal(0);
  isRunning = signal(true);

  editing = input(false);
  finished = output();

  timer = setInterval(() => {
    if (this.isRunning()) {
      this.seconds.update((s) => s + 1);
    }
  }, 1000);

  togglePause() {
    this.isRunning.update((running) => !running);
  }

  formatDuration(total: number) {
    const hours = String(Math.floor(total / 3600)).padStart(2, '0');
    return `${hours}:${formatTime(total % 3600)}`;
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
