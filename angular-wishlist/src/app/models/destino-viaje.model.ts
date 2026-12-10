export class DestinoViaje {
  id?: number;
  nombre: string;
  imagenUrl: string;
  votos: number;

  constructor(n: string, u: string, v: number = 0, id?: number) {
    this.id = id;
    this.nombre = n;
    this.imagenUrl = u;
    this.votos = v;
  }
}
