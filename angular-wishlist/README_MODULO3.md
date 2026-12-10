# Entrega Proyecto Módulo 3 - Angular Wishlist

## Pasos para instalar y probar

1. Copia el contenido de esta carpeta dentro de tu carpeta `angular-wishlist` (reemplazando los archivos existentes).
2. Abre una terminal en `angular-wishlist` e instala las nuevas dependencias (`express`, `cors`, `dexie`, `concurrently`):
   ```bash
   npm install
   ```
3. Ejecuta simultáneamente el servidor Express en memoria (`http://localhost:3000/api/destinos`) y la aplicación Angular (`http://localhost:4200`):
   ```bash
   npm run dev
   ```
   *(También puedes abrir dos terminales: en una `npm run api` y en la otra `npm start`).*

## Dónde está cada uno de los 10 requisitos

1. **Rutas protegidas con Guard:** `src/app/app.routes.ts` y `src/app/auth-guard.ts`.
2. **Modularización y estructura:** `src/app/` (componentes standalone, servicios, tokens, modelos y store).
3. **API Express en memoria (GET y POST JSON):** `server/index.js`.
4. **InjectionToken y configuración de providers (`useValue`, `useClass`):** `src/app/tokens/app.tokens.ts` y `src/app/app.config.ts`.
5. **Inyección de dependencias con `useClass` y `useExisting`:** `src/app/app.config.ts` (`DestinosStorageBase` -> `DestinosApiService` y `DestinosAuditService` -> `useExisting: DestinosApiService`).
6. **Comunicación asíncrona HTTP (`GET` y `POST`) con `HttpClient`:** `src/app/services/destinos-api.service.ts`.
7. **Disparo de Action de Redux (NgRx) al recibir respuesta del `POST`:** `DestinosApiService.crearDestino()` despacha `agregarDestinoExito`.
8. **Base de datos local IndexedDB con Dexie:** `src/app/services/destinos-db.service.ts`.
9. **Almacenamiento asíncrono en Dexie al guardar desde la API:** `DestinosDbService.guardarDestinoAsync()` invocado desde `DestinosApiService.crearDestino()`.
10. **Carga inicial con `APP_INITIALIZER`:** `inicializarAppFactory` en `src/app/app.config.ts`.
