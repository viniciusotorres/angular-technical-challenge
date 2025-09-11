import { Routes } from '@angular/router';

export const clientesRoutes: Routes = [
  {
    path: '',
    redirectTo: 'lista-clientes',
    pathMatch: 'full'
  },
  {
    path: 'lista-clientes',
    loadComponent: () => import('./pages/lista-clientes/lista-clientes.component').then((m) => m.ListaClientesComponent),
  }
];
