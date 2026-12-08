export class DestinoViaje {
  nombre: string;
  imagenUrl: string;
  votos: number;

  constructor(n: string, u: string, v: number = 0) {
    this.nombre = n;
    this.imagenUrl = u;
    this.votos = v;
  }
}
