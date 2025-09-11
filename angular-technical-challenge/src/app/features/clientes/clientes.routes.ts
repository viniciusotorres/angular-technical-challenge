import { Routes } from '@angular/router';

export const clientesRoutes: Routes = [
  {
    path: '',
    redirectTo: 'lista',
    pathMatch: 'full'
  },
  {
    path: 'lista',
    loadComponent: () => import('./pages/principal-clientes/principal-clientes.component')
      .then((m) => m.PrincipalClientesComponent),
  }
];
