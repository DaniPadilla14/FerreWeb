import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { CHElectricas } from './c-h-electricas';
import { Productos } from '../../servicios/productos';

describe('CHElectricas', () => {
  let component: CHElectricas;
  let fixture: ComponentFixture<CHElectricas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CHElectricas],
      providers: [
        {
          provide: Productos,
          useValue: {
            obtenerProductos: () => of([]),
          },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(CHElectricas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
