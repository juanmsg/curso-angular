import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DestinoViajeComponent } from './destino-viaje';

describe('DestinoViajeComponent', () => {
  let component: DestinoViajeComponent;
  let fixture: ComponentFixture<DestinoViajeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DestinoViajeComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DestinoViajeComponent);
    component = fixture.componentInstance;
    component.destino = {
      nombre: 'Bariloche',
      imagenUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      votos: 0
    };
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle animation state when ir() is called', () => {
    expect(component.estadoAnimacion).toBe('normal');
    component.ir();
    expect(component.estadoAnimacion).toBe('actualizado');
  });
});
