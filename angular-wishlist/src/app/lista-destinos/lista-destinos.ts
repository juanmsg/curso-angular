import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DestinoViajeComponent } from '../destino-viaje/destino-viaje';
import { DestinoViaje as DestinoViajeModel } from '../models/destino-viaje.model';

@Component({
  selector: 'app-lista-destinos',
  standalone: true,
  imports: [CommonModule, DestinoViajeComponent],
  templateUrl: './lista-destinos.html',
  styleUrl: './lista-destinos.css'
})
export class ListaDestinos {
  destinos: DestinoViajeModel[];
  destinoSeleccionado: DestinoViajeModel | null = null;

  constructor() {
    this.destinos = [
      new DestinoViajeModel('Bariloche', 'https://picsum.photos/seed/bariloche/600/400'),
      new DestinoViajeModel('Buenos Aires', 'https://picsum.photos/seed/buenosaires/600/400'),
      new DestinoViajeModel('Barcelona', 'https://picsum.photos/seed/barcelona/600/400'),
      new DestinoViajeModel('Lima', 'https://picsum.photos/seed/lima/600/400')
    ];
  }

  guardar(nombre: string, url: string): boolean {
    const nombreLimpio = nombre.trim();
    const urlLimpia = url.trim() || `https://picsum.photos/seed/${encodeURIComponent(nombreLimpio)}/600/400`;

    if (!nombreLimpio) {
      return false;
    }

    this.destinos.push(new DestinoViajeModel(nombreLimpio, urlLimpia));
    return false;
  }

  elegido(d: DestinoViajeModel): void {
    this.destinoSeleccionado = d;
  }
}
