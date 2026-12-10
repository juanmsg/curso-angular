import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { Observable, tap } from 'rxjs';
import { DestinoViaje } from '../models/destino-viaje.model';
import { APP_CONFIG, DESTINOS_API_URL } from '../tokens/app.tokens';
import { DestinosDbService } from './destinos-db.service';
import {
  agregarDestinoExito,
  cargarDestinosExito
} from '../store/destinos.actions';

// Clase base / interfaz para demostrar useClass y useExisting
export abstract class DestinosStorageBase {
  abstract obtenerDestinos(): Observable<DestinoViaje[]>;
  abstract crearDestino(destino: DestinoViaje): Observable<DestinoViaje>;
}

// Implementación principal inyectada vía useClass
@Injectable({
  providedIn: 'root'
})
export class DestinosApiService extends DestinosStorageBase {
  private http = inject(HttpClient);
  private apiUrl = inject(DESTINOS_API_URL);
  private appConfig = inject(APP_CONFIG);
  private db = inject(DestinosDbService);
  private store = inject(Store);

  obtenerDestinos(): Observable<DestinoViaje[]> {
    return this.http.get<DestinoViaje[]>(this.apiUrl).pipe(
      tap((items) => {
        const modelos = items.map(
          (i) => new DestinoViaje(i.nombre, i.imagenUrl, i.votos ?? 0, i.id)
        );
        this.store.dispatch(cargarDestinosExito({ destinos: modelos }));
      })
    );
  }

  crearDestino(destino: DestinoViaje): Observable<DestinoViaje> {
    console.log(`[${this.appConfig.appName}] Enviando POST a ${this.apiUrl}`);
    return this.http
      .post<DestinoViaje>(this.apiUrl, {
        nombre: destino.nombre,
        imagenUrl: destino.imagenUrl,
        votos: destino.votos
      })
      .pipe(
        tap((respuesta) => {
          const destinoCreado = new DestinoViaje(
            respuesta.nombre,
            respuesta.imagenUrl,
            respuesta.votos ?? 0,
            respuesta.id
          );

          // Consigna 7: Al recibir respuesta positiva del POST, despachamos una Action de Redux
          this.store.dispatch(agregarDestinoExito({ destino: destinoCreado }));

          // Consigna 8 y 9: Persistencia asíncrona en IndexedDB con Dexie
          void this.db.guardarDestinoAsync(destinoCreado);
        })
      );
  }
}

// Alias inyectado vía useExisting apuntando a DestinosApiService
@Injectable({
  providedIn: 'root'
})
export class DestinosAuditService {
  private apiService = inject(DestinosApiService);

  sincronizar(): Observable<DestinoViaje[]> {
    return this.apiService.obtenerDestinos();
  }
}
