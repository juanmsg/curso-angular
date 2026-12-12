import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DestinoViaje } from '../models/destino-viaje.model';

@Component({
  selector: 'app-destino-viaje',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './destino-viaje.html',
  styleUrl: './destino-viaje.css',
  host: {
    '[attr.data-anim-state]': 'estadoAnimacion',
    '[style.transform]': "estadoAnimacion === 'actualizado' ? 'scale(1.02)' : 'scale(1)'",
    '[style.backgroundColor]': "estadoAnimacion === 'actualizado' ? '#f0f8ff' : '#ffffff'",
    '[style.transition]': "'transform 250ms ease-in-out, background-color 250ms ease-in-out'"
  }
})
export class DestinoViajeComponent implements OnChanges {
  @Input() destino!: DestinoViaje;
  @Output() onElegido = new EventEmitter<void>();
  @Output() onBorrar = new EventEmitter<void>();
  @Output() onVotarMas = new EventEmitter<void>();
  @Output() onVotarMenos = new EventEmitter<void>();

  estadoAnimacion: 'normal' | 'actualizado' = 'normal';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['destino'] && !changes['destino'].firstChange) {
      this.estadoAnimacion =
        this.estadoAnimacion === 'normal' ? 'actualizado' : 'normal';
    }
  }

  ir(): void {
    this.estadoAnimacion =
      this.estadoAnimacion === 'normal' ? 'actualizado' : 'normal';
    this.onElegido.emit();
  }

  elegir(): void {
    this.estadoAnimacion =
      this.estadoAnimacion === 'normal' ? 'actualizado' : 'normal';
    this.onElegido.emit();
  }

  borrar(): void {
    this.onBorrar.emit();
  }

  votarMas(): void {
    this.estadoAnimacion =
      this.estadoAnimacion === 'normal' ? 'actualizado' : 'normal';
    this.onVotarMas.emit();
  }

  votarMenos(): void {
    this.estadoAnimacion =
      this.estadoAnimacion === 'normal' ? 'actualizado' : 'normal';
    this.onVotarMenos.emit();
  }
}
