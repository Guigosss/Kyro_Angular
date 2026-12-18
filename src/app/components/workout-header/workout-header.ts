import { Component, OnDestroy, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [FormsModule, RouterLink, TranslocoPipe],
  selector: 'app-workout-header',
  styleUrl: './workout-header.scss',
  templateUrl: './workout-header.html',
})
export class WorkoutHeader implements OnDestroy {
  name = signal('');
  date = signal(new Date().toISOString().slice(0, 10));

  seconds = signal(0);
  isRunning = signal(true);

  finished = output();

  timer = setInterval(() => {
    if (this.isRunning()) {
      this.seconds.update((s) => s + 1);
    }
  }, 1000);

  togglePause() {
    this.isRunning.update((running) => !running);
  }

  formatTime(total: number) {
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
