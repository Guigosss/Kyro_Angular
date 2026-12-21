import { isAuthenticatedGuard } from './guards/is-authenticated-guard';
import { Login } from './pages/login/login';
import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';
import { Home } from './pages/home/home';
import { NewWorkout } from './pages/new-workout/new-workout';
import { Exercises } from './pages/exercises/exercises';
import { Workouts } from './pages/workouts/workouts';
import { Routines } from './pages/routines/routines';
import { WorkoutDetail } from './pages/workout-detail/workout-detail';
import { Progression } from './pages/progression/progression';

export const routes: Routes = [
  { path: 'login', component: Login, title: 'pages.login' },
  {
    path: '',
    component: MainLayout,
    canActivate: [isAuthenticatedGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home, title: 'pages.home' },
      { path: 'workouts', component: Workouts, title: 'pages.workouts' },
      { path: 'workouts/new', component: NewWorkout, title: 'pages.newWorkout' },
      { path: 'workouts/:id', component: WorkoutDetail, title: 'pages.workoutDetail' },
      { path: 'workouts/:id/edit', component: NewWorkout, title: 'pages.editWorkout' },
      { path: 'exercises', component: Exercises, title: 'pages.exercises' },
      { path: 'routines', component: Routines, title: 'pages.routines' },
      { path: 'progression', component: Progression, title: 'pages.progression' },
    ],
  },
  { path: '**', redirectTo: '' },
];
