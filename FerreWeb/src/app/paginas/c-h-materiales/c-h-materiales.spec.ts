import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { CHMateriales } from './c-h-materiales';
import { Productos } from '../../servicios/productos';

describe('CHMateriales', () => {
  let component: CHMateriales;
  let fixture: ComponentFixture<CHMateriales>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CHMateriales],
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

    fixture = TestBed.createComponent(CHMateriales);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
