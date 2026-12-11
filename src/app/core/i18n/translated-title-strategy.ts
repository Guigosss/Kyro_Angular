import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { Subscription } from 'rxjs';
import { APP_NAME } from '../app-info';

@Injectable({ providedIn: 'root' })
export class TranslatedTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly transloco = inject(TranslocoService);
  private subscription?: Subscription;

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const key = this.buildTitle(snapshot);
    this.subscription?.unsubscribe();

    if (!key) {
      this.title.setTitle(APP_NAME);
      return;
    }

    this.subscription = this.transloco
      .selectTranslate(key)
      .subscribe((label) => this.title.setTitle(`${label} · ${APP_NAME}`));
  }
}
