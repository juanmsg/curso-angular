import { createReducer, on } from '@ngrx/store';
import { DestinoViaje } from '../models/destino-viaje.model';
import {
  agregarDestino,
  agregarDestinoExito,
  eliminarDestino,
  registrarTrackingTag,
  resetearVotos,
  votarNegativo,
  votarPositivo
} from './destinos.actions';

export interface DestinosState {
  items: DestinoViaje[];
  trackingCounts: Record<string, number>;
}

export const initialState: DestinosState = {
  items: [
    {
      nombre: 'Bariloche',
      imagenUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      votos: 0
    }
  ],
  trackingCounts: {}
};

export const destinosReducer = createReducer(
  initialState,
  on(agregarDestino, (state, { destino }) => ({
    ...state,
    items: [...state.items, { ...destino, votos: destino.votos ?? 0 }]
  })),
  on(agregarDestinoExito, (state, { destino }) => ({
    ...state,
    items: [...state.items, { ...destino, votos: destino.votos ?? 0 }]
  })),
  on(eliminarDestino, (state, { indice }) => ({
    ...state,
    items: state.items.filter((_, i) => i !== indice)
  })),
  on(votarPositivo, (state, { indice }) => ({
    ...state,
    items: state.items.map((item, i) =>
      i === indice ? { ...item, votos: (item.votos ?? 0) + 1 } : item
    )
  })),
  on(votarNegativo, (state, { indice }) => ({
    ...state,
    items: state.items.map((item, i) =>
      i === indice ? { ...item, votos: (item.votos ?? 0) - 1 } : item
    )
  })),
  on(resetearVotos, (state) => ({
    ...state,
    items: state.items.map((item) => ({ ...item, votos: 0 }))
  })),
  on(registrarTrackingTag, (state, { tags }) => {
    const updatedCounts: Record<string, number> = { ...state.trackingCounts };
    for (const tag of tags) {
      const cleanTag = tag.trim();
      if (cleanTag) {
        updatedCounts[cleanTag] = (updatedCounts[cleanTag] ?? 0) + 1;
      }
    }
    return {
      ...state,
      trackingCounts: updatedCounts
    };
  })
);
