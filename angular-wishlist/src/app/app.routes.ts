import { Routes } from '@angular/router';
import { ListaDestinos } from './lista-destinos/lista-destinos';

export const routes: Routes = [
  { path: '', redirectTo: 'destinos', pathMatch: 'full' },
  { path: 'destinos', component: ListaDestinos }
];
