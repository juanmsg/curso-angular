import {
  APP_INITIALIZER,
  ApplicationConfig,
  inject,
  provideBrowserGlobalErrorListeners
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideStore, Store } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideMapboxGL } from 'ngx-mapbox-gl';
import { catchError, firstValueFrom, of } from 'rxjs';

import { routes } from './app.routes';
import { destinosReducer } from './store/destinos.reducer';
import { DestinosEffects } from './store/destinos.effects';
import { APP_CONFIG, DESTINOS_API_URL } from './tokens/app.tokens';
import {
  DestinosApiService,
  DestinosAuditService,
  DestinosStorageBase
} from './services/destinos-api.service';
import { DestinosDbService } from './services/destinos-db.service';
import { cargarDestinosExito } from './store/destinos.actions';

// Consigna 10: APP_INITIALIZER carga los datos iniciales desde la API (y respaldo en Dexie)
export function inicializarAppFactory() {
  const apiService = inject(DestinosApiService);
  const dbService = inject(DestinosDbService);
  const store = inject(Store);

  return async () => {
    try {
      await firstValueFrom(
        apiService.obtenerDestinos().pipe(catchError(() => of([])))
      );
    } catch {
      const locales = await dbService.obtenerTodosAsync();
      if (locales.length > 0) {
        store.dispatch(cargarDestinosExito({ destinos: locales }));
      }
    }
  };
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideRouter(routes),
    provideStore({ destinos: destinosReducer }),
    provideEffects([DestinosEffects]),
    provideStoreDevtools({ maxAge: 25 }),
    provideMapboxGL({ accessToken: '' }),

    // Consigna 4: InjectionToken con useValue
    {
      provide: APP_CONFIG,
      useValue: {
        apiEndpoint: 'http://localhost:3000/api/destinos',
        appName: 'Angular Wishlist - Módulo 3'
      }
    },
    {
      provide: DESTINOS_API_URL,
      useValue: 'http://localhost:3000/api/destinos'
    },

    // Consigna 4 y 5: Providers con useClass y useExisting
    {
      provide: DestinosStorageBase,
      useClass: DestinosApiService
    },
    {
      provide: DestinosAuditService,
      useExisting: DestinosApiService
    },

    // Consigna 10: APP_INITIALIZER
    {
      provide: APP_INITIALIZER,
      useFactory: inicializarAppFactory,
      multi: true
    }
  ]
};
