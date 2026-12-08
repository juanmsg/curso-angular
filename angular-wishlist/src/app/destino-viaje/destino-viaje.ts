import { Component, HostBinding, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DestinoViaje } from '../models/destino-viaje.model';

@Component({
  selector: 'app-destino-viaje',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './destino-viaje.html',
  styleUrl: './destino-viaje.css'
})
export class DestinoViajeComponent {
  @Input() destino!: DestinoViaje;
  @Output() clicked: EventEmitter<DestinoViaje> = new EventEmitter();
  @HostBinding('attr.class') cssClass = 'col-md-4';

  ir(): boolean {
    this.clicked.emit(this.destino);
    return false;
  }
}
