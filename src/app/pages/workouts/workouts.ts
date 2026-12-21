import { DecimalPipe, formatDate } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pagination } from '../../components/pagination/pagination';
import { LanguageService } from '../../core/i18n/language';
import { getSets, getVolume } from '../../core/workout-stats';
import { WorkoutSessionResponse } from '../../models/workout-session';
import { WorkoutSessionService } from '../../services/workout-session.service';
import { ToDayLabelPipe } from '../../pipes/to-day-label-pipe';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [DecimalPipe, ToDayLabelPipe, TranslocoPipe, RouterLink, Pagination],
  selector: 'app-workouts',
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
    return this.sessions().filter((session) => session.date.startsWith(currentMonth));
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

  countSets(session: WorkoutSessionResponse) {
    return getSets(session.exercises).length;
  }

  volume(session: WorkoutSessionResponse) {
    return getVolume(session.exercises);
  }

  monthExercises() {
    return this.monthSessions().flatMap((session) => session.exercises);
  }

  monthSets() {
    return getSets(this.monthExercises()).length;
  }

  monthVolume() {
    return getVolume(this.monthExercises());
  }
}
