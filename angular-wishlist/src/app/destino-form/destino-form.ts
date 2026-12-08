import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  OnDestroy,
  Output,
  ViewChild,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { Subscription, debounceTime, distinctUntilChanged, fromEvent, map } from 'rxjs';
import { DestinoViaje as DestinoViajeModel } from '../models/destino-viaje.model';

const DESTINOS_SUGERIDOS: string[] = [
  'Tokio',
  'Toronto',
  'Tulum',
  'Bariloche',
  'Buenos Aires',
  'Barcelona',
  'Bogotá',
  'Berlín',
  'Lima',
  'Lisboa',
  'Londres',
  'Madrid',
  'Medellín',
  'París',
  'Roma',
  'Seúl'
];

function longitudMinimaValidator(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = (control.value ?? '').toString().trim();
    if (!valor) {
      return null;
    }
    return valor.length < min ? { longitudMinima: { requiredLength: min } } : null;
  };
}

@Component({
  selector: 'app-destino-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './destino-form.html',
  styleUrl: './destino-form.css'
})
export class DestinoForm implements AfterViewInit, OnDestroy {
  @Output() onItemAdded: EventEmitter<DestinoViajeModel> = new EventEmitter<DestinoViajeModel>();
  @ViewChild('nombreInput') nombreInputRef?: ElementRef<HTMLInputElement>;

  private fb = inject(FormBuilder);
  private autocompleteSub?: Subscription;

  fg: FormGroup;
  sugerencias: string[] = [];

  constructor() {
    this.fg = this.fb.group({
      nombre: ['', [Validators.required, longitudMinimaValidator(3)]],
      url: ['', Validators.required]
    });
  }

  ngAfterViewInit(): void {
    const inputEl = this.nombreInputRef?.nativeElement;
    if (!inputEl) {
      return;
    }

    this.autocompleteSub = fromEvent<Event>(inputEl, 'input')
      .pipe(
        map((event) => ((event.target as HTMLInputElement)?.value ?? '').trim()),
        debounceTime(200),
        distinctUntilChanged()
      )
      .subscribe((texto) => {
        if (texto.length < 4) {
          this.sugerencias = [];
          return;
        }

        const consulta = texto.toLowerCase();
        this.sugerencias = DESTINOS_SUGERIDOS.filter((item) =>
          item.toLowerCase().includes(consulta)
        );
      });
  }

  seleccionarSugerencia(sugerencia: string): void {
    this.fg.get('nombre')?.setValue(sugerencia);
    this.fg.get('nombre')?.markAsDirty();
    this.fg.get('nombre')?.markAsTouched();
    this.sugerencias = [];
  }

  guardar(): boolean {
    if (this.fg.invalid) {
      this.fg.markAllAsTouched();
      return false;
    }

    const nombre = (this.fg.get('nombre')?.value ?? '').toString().trim();
    const url = (this.fg.get('url')?.value ?? '').toString().trim();

    if (!nombre || !url) {
      return false;
    }

    const nuevoDestino = new DestinoViajeModel(nombre, url);
    this.onItemAdded.emit(nuevoDestino);
    this.fg.reset({ nombre: '', url: '' });
    this.sugerencias = [];
    return false;
  }

  ngOnDestroy(): void {
    this.autocompleteSub?.unsubscribe();
  }
}
