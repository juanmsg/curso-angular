import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap } from 'rxjs/operators';
import {
  agregarDestino,
  agregarDestinoExito,
  resetearVotos,
  votarNegativo,
  votarPositivo
} from './destinos.actions';

@Injectable()
export class DestinosEffects {
  private actions$ = inject(Actions);

  logAccionVoto$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          agregarDestino,
          agregarDestinoExito,
          votarPositivo,
          votarNegativo,
          resetearVotos
        ),
        tap((accion) => {
          console.log('[NgRx Effect] Acción ejecutada:', accion.type);
        })
      ),
    { dispatch: false }
  );
}
