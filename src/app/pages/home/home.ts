import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageService } from '../../core/i18n/language';
import { RoutineResponse } from '../../models/routine';
import { AuthService } from '../../services/auth.service';
import { RoutineService } from '../../services/routine.service';

@Component({
  imports: [TranslocoPipe, RouterLink],
  selector: 'app-home',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  private readonly _routineService = inject(RoutineService);

  authService = inject(AuthService);
  language = inject(LanguageService);

  routines = signal<RoutineResponse[]>([]);

  ngOnInit() {
    //- Only the first 5 routines
    this._routineService.findAll().subscribe((page) => {
      this.routines.set(page.content.slice(0, 5));
    });
  }

  today() {
    const locale = this.language.current() === 'fr' ? 'fr-FR' : 'en-GB';
    return new Date().toLocaleDateString(locale, {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  }
}
