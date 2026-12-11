import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  path: string;
}

interface NavSection {
  title?: string;
  items: NavItem[];
}

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-sidebar',
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly sections: NavSection[] = [
    { items: [{ label: 'Dashboard', path: '/dashboard' }] },
    { title: 'Encode', items: [{ label: 'Workouts', path: '/workouts/new' }] },
  ];
}
