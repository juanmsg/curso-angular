import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DestinoForm } from './destino-form';

describe('DestinoForm', () => {
  let component: DestinoForm;
  let fixture: ComponentFixture<DestinoForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DestinoForm],
    }).compileComponents();

    fixture = TestBed.createComponent(DestinoForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
