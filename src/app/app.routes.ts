import { isAuthenticatedGuard } from './guards/is-authenticated-guard';
import { Login } from './pages/login/login';
import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { NewWorkout } from './pages/new-workout/new-workout';

export const routes: Routes = [
  { path: 'login', component: Login, title: 'Login' },
  {
    path: '',
    component: MainLayout,
    canActivate: [isAuthenticatedGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard, title: 'pages.dashboard' },
      { path: 'workouts/new', component: NewWorkout, title: 'New workout' },
    ],
  },
  { path: '**', redirectTo: '' },
];
