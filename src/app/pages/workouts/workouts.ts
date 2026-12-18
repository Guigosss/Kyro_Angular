import { DecimalPipe, formatDate } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/i18n/language';
import { WorkoutSessionResponse } from '../../models/workout-session';
import { WorkoutSessionService } from '../../services/workout-session.service';
import { ToDayLabelPipe } from '../../pipes/to-day-label-pipe';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [DecimalPipe, ToDayLabelPipe, TranslocoPipe],
  selector: 'app-workouts',
  styleUrl: './workouts.scss',
  templateUrl: './workouts.html',
})
export class Workouts implements OnInit {
  private _workoutSessionService = inject(WorkoutSessionService);

  language = inject(LanguageService);

  sessions = signal<WorkoutSessionResponse[]>([]);
  period = signal('week');
  pageNumber = signal(0);

  periods = ['week', 'month', 'all'];
  pageSize = 10;
  today = new Date();

  ngOnInit() {
    this._workoutSessionService.findAll().subscribe((page) => {
      this.sessions.set(page.content.sort((a, b) => b.date.localeCompare(a.date)));
    });
  }

  month(date: string) {
    return date.slice(0, 7);
  }

  weekSessions() {
    const day = this.today.getDay() || 7;

    const monday = new Date(this.today);
    monday.setDate(monday.getDate() - day + 1);
    const sunday = new Date(this.today);
    sunday.setDate(sunday.getDate() - day + 7);

    const start = formatDate(monday, 'yyyy-MM-dd', 'en');
    const end = formatDate(sunday, 'yyyy-MM-dd', 'en');
    return this.sessions().filter((session) => session.date >= start && session.date <= end);
  }

  monthSessions() {
    const currentMonth = formatDate(this.today, 'yyyy-MM', 'en');
    return this.sessions().filter((session) => this.month(session.date) === currentMonth);
  }

  filteredSessions() {
    if (this.period() === 'week') {
      return this.weekSessions();
    }

    if (this.period() === 'month') {
      return this.monthSessions();
    }

    return this.sessions();
  }

  changePeriod(name: string) {
    this.period.set(name);
    this.pageNumber.set(0);
  }

  pageSessions() {
    const start = this.pageNumber() * this.pageSize;
    return this.filteredSessions().slice(start, start + this.pageSize);
  }

  totalPages() {
    return Math.ceil(this.filteredSessions().length / this.pageSize);
  }

  previous() {
    this.pageNumber.update((page) => page - 1);
  }

  next() {
    this.pageNumber.update((page) => page + 1);
  }

  countSets(session: WorkoutSessionResponse) {
    let total = 0;
    for (const exercise of session.exercises) {
      total += exercise.sets.length;
    }
    return total;
  }

  volume(session: WorkoutSessionResponse) {
    let total = 0;
    for (const exercise of session.exercises) {
      for (const set of exercise.sets) {
        total += (set.weight ?? 0) * (set.reps ?? 0);
      }
    }
    return total;
  }

  monthSets() {
    let total = 0;
    for (const session of this.monthSessions()) {
      total += this.countSets(session);
    }
    return total;
  }

  monthVolume() {
    let total = 0;
    for (const session of this.monthSessions()) {
      total += this.volume(session);
    }
    return total;
  }
}
