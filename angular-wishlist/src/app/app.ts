import { Component, signal } from '@angular/core';
import { ListaDestinos } from './lista-destinos/lista-destinos';

@Component({
  imports: [ListaDestinos],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-wishlist');
}
