import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import {provideRouter, withComponentInputBinding, withHashLocation} from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import {provideAnimations} from "@angular/platform-browser/animations";
import {provideHttpClient, withInterceptors } from '@angular/common/http';
import {authInterceptor} from "./core/interceptor/auth.interceptor";
import { MatPaginatorIntl } from '@angular/material/paginator';
import { getBrPaginatorIntl } from './shared/services/traducao/traducao';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding(), withHashLocation()),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimationsAsync(),
    provideAnimations(),
    {
      provide: MatPaginatorIntl,
      useValue: getBrPaginatorIntl()
    }
]};
