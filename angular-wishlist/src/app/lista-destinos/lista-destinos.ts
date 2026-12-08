import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { DestinoViajeComponent } from '../destino-viaje/destino-viaje';
import { DestinoForm } from '../destino-form/destino-form';
import { DestinoViaje as DestinoViajeModel } from '../models/destino-viaje.model';
import {
  agregarDestino,
  eliminarDestino,
  resetearVotos,
  votarNegativo,
  votarPositivo
} from '../store/destinos.actions';
import { DestinosState } from '../store/destinos.reducer';

@Component({
  selector: 'app-lista-destinos',
  standalone: true,
  imports: [CommonModule, DestinoViajeComponent, DestinoForm],
  templateUrl: './lista-destinos.html',
  styleUrl: './lista-destinos.css'
})
export class ListaDestinos {
  private store = inject(Store<{ destinos: DestinosState }>);

  destinos$: Observable<DestinoViajeModel[]> = this.store.select(
    (state) => state.destinos.items
  );
  destinoSeleccionado: DestinoViajeModel | null = null;

  agregado(d: DestinoViajeModel): void {
    this.store.dispatch(agregarDestino({ destino: d }));
  }

  borrar(indice: number): void {
    this.store.dispatch(eliminarDestino({ indice }));
  }

  votarMas(indice: number): void {
    this.store.dispatch(votarPositivo({ indice }));
  }

  votarMenos(indice: number): void {
    this.store.dispatch(votarNegativo({ indice }));
  }

  resetVotos(): void {
    this.store.dispatch(resetearVotos());
  }

  elegido(d: DestinoViajeModel): void {
    this.destinoSeleccionado = d;
  }
}
