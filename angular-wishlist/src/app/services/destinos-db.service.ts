import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { DestinoViaje } from '../models/destino-viaje.model';

export interface DestinoRegistro {
  id?: number;
  nombre: string;
  imagenUrl: string;
  votos: number;
}

@Injectable({
  providedIn: 'root'
})
export class DestinosDbService extends Dexie {
  destinos!: Table<DestinoRegistro, number>;

  constructor() {
    super('AngularWishlistDB');
    this.version(1).stores({
      destinos: '++id, nombre, imagenUrl, votos'
    });
  }

  async guardarDestinoAsync(destino: DestinoViaje): Promise<number> {
    return await this.destinos.add({
      nombre: destino.nombre,
      imagenUrl: destino.imagenUrl,
      votos: destino.votos
    });
  }

  async obtenerTodosAsync(): Promise<DestinoViaje[]> {
    const registros = await this.destinos.toArray();
    return registros.map(
      (r) => new DestinoViaje(r.nombre, r.imagenUrl, r.votos, r.id)
    );
  }
}
