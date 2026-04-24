import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { Jardineria } from './jardineria';
import { Productos } from '../../servicios/productos';

describe('Jardineria', () => {
  let component: Jardineria;
  let fixture: ComponentFixture<Jardineria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Jardineria],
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

    fixture = TestBed.createComponent(Jardineria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
