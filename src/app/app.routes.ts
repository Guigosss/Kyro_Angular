import { isAuthenticatedGuard } from './guards/is-authenticated-guard';
import { Login } from './pages/login/login';
import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { NewWorkout } from './pages/new-workout/new-workout';
import { Exercises } from './pages/exercises/exercises';
import { Workouts } from './pages/workouts/workouts';
import { Routines } from './pages/routines/routines';

export const routes: Routes = [
  { path: 'login', component: Login, title: 'pages.login' },
  {
    path: '',
    component: MainLayout,
    canActivate: [isAuthenticatedGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard, title: 'pages.dashboard' },
      { path: 'workouts', component: Workouts, title: 'pages.workouts' },
      { path: 'workouts/new', component: NewWorkout, title: 'pages.newWorkout' },
      { path: 'exercises', component: Exercises, title: 'pages.exercises' },
      { path: 'routines', component: Routines, title: 'pages.routines' },
    ],
  },
  { path: '**', redirectTo: '' },
];
