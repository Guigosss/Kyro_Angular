import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

interface NavItem {
  labelKey: string;
  path: string;
}

interface NavSection {
  titleKey?: string;
  items: NavItem[];
}

@Component({
  imports: [RouterLink, RouterLinkActive, TranslocoPipe],
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly sections: NavSection[] = [
    { items: [{ labelKey: 'nav.home', path: '/home' }] },
    {
      titleKey: 'nav.encode',
      items: [
        { labelKey: 'nav.workouts', path: '/workouts' },
        { labelKey: 'nav.exercises', path: '/exercises' },
        { labelKey: 'nav.routines', path: '/routines' },
      ],
    },
    {
      titleKey: 'nav.analyze',
      items: [{ labelKey: 'nav.progression', path: '/progression' }],
    },
  ];
}
