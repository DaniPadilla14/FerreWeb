import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { GestionProductos } from './gestion-productos';
import { Productos } from '../../servicios/productos';
import { Categorias } from '../../servicios/categorias';
import { Proveedores } from '../../servicios/proveedores';

describe('GestionProductos', () => {
  let component: GestionProductos;
  let fixture: ComponentFixture<GestionProductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionProductos],
      providers: [provideRouter([])],
    })
    .compileComponents();

    TestBed.overrideProvider(Productos, {
      useValue: {
        obtenerProductos: () => of([]),
      },
    });
    TestBed.overrideProvider(Categorias, {
      useValue: {
        obtenerCategorias: () => of([]),
      },
    });
    TestBed.overrideProvider(Proveedores, {
      useValue: {
        obtenerProveedores: () => of([]),
      },
    });

    fixture = TestBed.createComponent(GestionProductos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
