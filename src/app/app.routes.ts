import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./modules/home/home.component').then(c => c.HomeComponent),
  },
  {
    path: '',
    loadComponent: () => import('./core/layout/app-shell/app-shell.component').then(c => c.AppShellComponent),
    children: [
      {
        path: 'usuarios-perfis',
        loadChildren: () => import('./modules/usuario/usuario.routes').then(r => r.usuarioRoutes),
      },

      { path: '', redirectTo: '', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: '' },
];
