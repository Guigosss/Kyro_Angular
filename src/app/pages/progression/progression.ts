import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { ChartData, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { LanguageService } from '../../core/i18n/language';
import { getVolume } from '../../core/workout-stats';
import { WorkoutSessionResponse } from '../../models/workout-session';
import { WorkoutSessionService } from '../../services/workout-session.service';

@Component({
  imports: [TranslocoPipe, BaseChartDirective],
  selector: 'app-progression',
  templateUrl: './progression.html',
})
export class Progression implements OnInit {
  private readonly _workoutSessionService = inject(WorkoutSessionService);
  private readonly _transloco = inject(TranslocoService);
  private readonly _language = inject(LanguageService);

  sessions = signal<WorkoutSessionResponse[]>([]);

  chartData = computed<ChartData<'bar' | 'line'>>(() => {
    const labels: string[] = [];
    const volumes: number[] = [];

    //- Monday of the current week
    const monday = new Date();
    monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));

    //- The last 10 weeks, the oldest first
    for (let i = 9; i >= 0; i--) {
      const start = new Date(monday);
      start.setDate(monday.getDate() - i * 7);
      const end = new Date(start);
      end.setDate(start.getDate() + 7);

      const weekSessions = this.sessions().filter((session) => {
        const date = new Date(session.date + 'T00:00');
        return date >= start && date < end;
      });

      const volume = getVolume(weekSessions.flatMap((session) => session.exercises));

      labels.push(start.toLocaleDateString(this._language.current(), { day: 'numeric', month: 'short' }));
      volumes.push(Math.round(volume / 100) / 10);
    }

    const average = volumes.reduce((sum, volume) => sum + volume, 0) / volumes.length;

    return {
      labels,
      datasets: [
        {
          type: 'bar',
          label: this._transloco.translate('progression.weeklyVolume'),
          data: volumes,
          backgroundColor: '#c8323c',
        },
        {
          type: 'line',
          label: this._transloco.translate('progression.average'),
          data: volumes.map(() => average),
          borderColor: '#5b6472',
          borderDash: [6, 6],
          pointRadius: 0,
        },
      ],
    };
  });

  chartOptions: ChartOptions<'bar' | 'line'> = {
    maintainAspectRatio: false,
  };

  ngOnInit() {
    this._workoutSessionService.findAll().subscribe((page) => this.sessions.set(page.content));
  }
}
