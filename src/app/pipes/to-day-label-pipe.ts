import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'toDayLabel' })
export class ToDayLabelPipe implements PipeTransform {
  transform(value: string, lang: string): string {
    const date = new Date(value + 'T00:00');

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = Math.round((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (days === 0) {
      return lang === 'fr' ? "Aujourd'hui" : 'Today';
    }
    if (days === 1) {
      return lang === 'fr' ? 'Hier' : 'Yesterday';
    }

    return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
}
