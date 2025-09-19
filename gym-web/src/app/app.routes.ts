import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/sesiones/sesiones-list.component')
        .then(m => m.SesionesListComponent),
  },
  {
    path: 'miembros',
    loadComponent: () =>
      import('./features/miembros/miembros-list.component')
        .then(m => m.MiembrosListComponent),
  },
  {
    path: 'entrenadores',
    loadComponent: () =>
      import('./features/entrenadores/entrenadores-list.component')
        .then(m => m.EntrenadoresListComponent),
  },
];
