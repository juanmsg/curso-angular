import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  readonly auth = inject(Auth);
  private readonly router = inject(Router);

  iniciarSesion(): void {
    this.auth.login();
    this.router.navigate(['/panel']);
  }

  cerrarSesion(): void {
    this.auth.logout();
  }
}
