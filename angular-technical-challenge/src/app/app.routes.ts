import { Routes } from '@angular/router';
import {AuthGuard} from "./core/guards/auth.guard";
import {NoAuthGuard} from "./core/guards/no-auth.guard";
import {NotFoundCommonComponent} from "./shared/components/not-found-common/not-found-common.component";

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.authRoutes),
    canActivate: [NoAuthGuard]
  },
  {
    path: 'clientes',
    loadChildren: () => import('./features/clientes/clientes.routes').then((m) => m.clientesRoutes),
    canActivate: [AuthGuard]
  },
  {
    path: '**',
    component: NotFoundCommonComponent
  }
];
