import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private readonly _estaLogueado = signal<boolean>(false);

  estaLogueado(): boolean {
    return this._estaLogueado();
  }

  login(): void {
    this._estaLogueado.set(true);
  }

  logout(): void {
    this._estaLogueado.set(false);
  }
}
