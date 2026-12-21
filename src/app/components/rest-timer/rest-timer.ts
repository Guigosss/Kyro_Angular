import { Component, OnDestroy, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { formatTime } from '../../core/format-time';

@Component({
  imports: [TranslocoPipe],
  selector: 'app-rest-timer',
  templateUrl: './rest-timer.html',
})
export class RestTimer implements OnDestroy {
  formatTime = formatTime;

  total = 120;
  remaining = signal(0);

  timer = setInterval(() => {
    if (this.remaining() > 0) {
      this.remaining.update((s) => s - 1);
    }
  }, 1000);

  start() {
    this.remaining.set(this.total);
  }

  skip() {
    this.remaining.set(0);
  }

  addTime(seconds: number) {
    this.remaining.update((s) => Math.min(this.total, Math.max(0, s + seconds)));
  }

  progress() {
    if (this.remaining() === 0) return 0;
    return ((this.total - this.remaining()) / this.total) * 100;
  }

  ngOnDestroy() {
    clearInterval(this.timer);
  }
}
