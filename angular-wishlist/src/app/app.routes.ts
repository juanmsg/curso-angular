import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Panel } from './panel/panel';
import { Seccion } from './seccion/seccion';
import { Detalle } from './detalle/detalle';
import { ListaDestinos } from './lista-destinos/lista-destinos';
import { authGuard } from './auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'destinos', pathMatch: 'full' },
  { path: 'destinos', component: ListaDestinos },
  { path: 'login', component: Login },
  {
    path: 'panel',
    component: Panel,
    canActivate: [authGuard]
  },
  {
    path: 'seccion',
    component: Seccion,
    children: [
      { path: 'detalle/:id', component: Detalle }
    ]
  }
];
