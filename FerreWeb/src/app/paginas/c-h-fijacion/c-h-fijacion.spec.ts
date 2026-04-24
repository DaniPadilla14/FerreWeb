import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { CHFijacion } from './c-h-fijacion';
import { Productos } from '../../servicios/productos';

describe('CHFijacion', () => {
  let component: CHFijacion;
  let fixture: ComponentFixture<CHFijacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ 
      imports: [CHFijacion],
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

    fixture = TestBed.createComponent(CHFijacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
