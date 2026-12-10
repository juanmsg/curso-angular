import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-detalle',
  imports: [],
  templateUrl: './detalle.html',
  styleUrl: './detalle.css'
})
export class Detalle {
  private readonly route = inject(ActivatedRoute);
  readonly id = signal<string | null>(this.route.snapshot.paramMap.get('id'));
}
