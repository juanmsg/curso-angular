import { createAction, props } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';

export const agregarDestino = createAction(
  '[Destinos] Agregar Destino',
  props<{ destino: DestinoViaje }>()
);

export const agregarDestinoExito = createAction(
  '[Destinos] Agregar Destino Exito',
  props<{ destino: DestinoViaje }>()
);

export const cargarDestinosExito = createAction(
  '[Destinos] Cargar Destinos Exito',
  props<{ destinos: DestinoViaje[] }>()
);

export const eliminarDestino = createAction(
  '[Destinos] Eliminar Destino',
  props<{ indice: number }>()
);

export const votarPositivo = createAction(
  '[Destinos] Votar Positivo',
  props<{ indice: number }>()
);

export const votarNegativo = createAction(
  '[Destinos] Votar Negativo',
  props<{ indice: number }>()
);

export const resetearVotos = createAction('[Destinos] Resetear Votos');

export const registrarTrackingTag = createAction(
  '[Tracking] Registrar Tracking Tag',
  props<{ tags: string[] }>()
);
