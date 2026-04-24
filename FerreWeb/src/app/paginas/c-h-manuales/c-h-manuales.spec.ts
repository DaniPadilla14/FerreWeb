import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { CHManuales } from './c-h-manuales';
import { Productos } from '../../servicios/productos';

describe('CHManuales', () => {
  let component: CHManuales;
  let fixture: ComponentFixture<CHManuales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CHManuales],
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

    fixture = TestBed.createComponent(CHManuales);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
