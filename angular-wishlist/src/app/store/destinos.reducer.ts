import { createReducer, on } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';
import {
  agregarDestino,
  agregarDestinoExito,
  cargarDestinosExito,
  eliminarDestino,
  resetearVotos,
  votarNegativo,
  votarPositivo
} from './destinos.actions';

export interface DestinosState {
  items: DestinoViaje[];
  cargados: boolean;
}

export const initialDestinosState: DestinosState = {
  items: [
    new DestinoViaje('Bariloche', 'https://picsum.photos/seed/bariloche/600/400'),
    new DestinoViaje('Buenos Aires', 'https://picsum.photos/seed/buenosaires/600/400'),
    new DestinoViaje('Barcelona', 'https://picsum.photos/seed/barcelona/600/400'),
    new DestinoViaje('Lima', 'https://picsum.photos/seed/lima/600/400')
  ],
  cargados: true
};

export const destinosReducer = createReducer(
  initialDestinosState,
  on(cargarDestinosExito, (state, { destinos }) => ({
    ...state,
    items: destinos.length > 0 ? destinos : state.items,
    cargados: true
  })),
  on(agregarDestino, (state, { destino }) => ({
    ...state,
    items: [...state.items, destino]
  })),
  on(agregarDestinoExito, (state, { destino }) => ({
    ...state,
    items: [...state.items, destino]
  })),
  on(eliminarDestino, (state, { indice }) => ({
    ...state,
    items: state.items.filter((_, i) => i !== indice)
  })),
  on(votarPositivo, (state, { indice }) => ({
    ...state,
    items: state.items.map((item, i) =>
      i === indice
        ? new DestinoViaje(item.nombre, item.imagenUrl, item.votos + 1, item.id)
        : item
    )
  })),
  on(votarNegativo, (state, { indice }) => ({
    ...state,
    items: state.items.map((item, i) =>
      i === indice
        ? new DestinoViaje(item.nombre, item.imagenUrl, item.votos - 1, item.id)
        : item
    )
  })),
  on(resetearVotos, (state) => ({
    ...state,
    items: state.items.map(
      (item) => new DestinoViaje(item.nombre, item.imagenUrl, 0, item.id)
    )
  }))
);
