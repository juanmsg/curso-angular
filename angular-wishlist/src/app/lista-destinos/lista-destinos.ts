import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable, catchError, of } from 'rxjs';
import { MapComponent, MarkerComponent, PopupComponent } from 'ngx-mapbox-gl';
import { DestinoViajeComponent } from '../destino-viaje/destino-viaje';
import { DestinoForm } from '../destino-form/destino-form';
import { DestinoViaje as DestinoViajeModel } from '../models/destino-viaje.model';
import { TrackClickDirective } from '../directives/track-click.directive';
import {
  agregarDestino,
  eliminarDestino,
  resetearVotos,
  votarNegativo,
  votarPositivo
} from '../store/destinos.actions';
import { DestinosState } from '../store/destinos.reducer';
import { DestinosStorageBase } from '../services/destinos-api.service';
import { DestinosDbService } from '../services/destinos-db.service';

@Component({
  selector: 'app-lista-destinos',
  standalone: true,
  imports: [
    CommonModule,
    DestinoViajeComponent,
    DestinoForm,
    MapComponent,
    MarkerComponent,
    PopupComponent,
    TrackClickDirective
  ],
  templateUrl: './lista-destinos.html',
  styleUrl: './lista-destinos.css'
})
export class ListaDestinos {
  private store = inject(Store<{ destinos: DestinosState }>);
  private storageService = inject(DestinosStorageBase);
  private dbService = inject(DestinosDbService);

  destinos$: Observable<DestinoViajeModel[]> = this.store.select(
    (state) => state.destinos.items
  );
  trackingEntries$: Observable<[string, number][]> = this.store.select(
    (state) => Object.entries(state.destinos.trackingCounts ?? {})
  );
  destinoSeleccionado: DestinoViajeModel | null = null;

  coordenadasMapa: [number, number] = [-76.532, 3.4516];
  mostrarMensajeMapa = false;

  agregado(d: DestinoViajeModel): void {
    this.storageService
      .crearDestino(d)
      .pipe(
        catchError(() => {
          this.store.dispatch(agregarDestino({ destino: d }));
          void this.dbService.guardarDestinoAsync(d);
          return of(d);
        })
      )
      .subscribe();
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

  alternarMensajeMapa(): void {
    this.mostrarMensajeMapa = !this.mostrarMensajeMapa;
  }
}
