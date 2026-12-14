import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { NewWorkout } from './pages/new-workout/new-workout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard, title: 'pages.dashboard' },
      { path: 'workouts/new', component: NewWorkout, title: 'New workout' },
    ],
  },
  { path: '**', redirectTo: '' },
];
