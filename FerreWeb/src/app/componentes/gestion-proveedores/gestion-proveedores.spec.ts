import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { GestionProveedores } from './gestion-proveedores';
import { Proveedores } from '../../servicios/proveedores';

describe('GestionProveedores', () => {
  let component: GestionProveedores;
  let fixture: ComponentFixture<GestionProveedores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionProveedores],
      providers: [provideRouter([])],
    })
    .compileComponents();

    TestBed.overrideProvider(Proveedores, {
      useValue: {
        obtenerProveedores: () => of([]),
      },
    });

    fixture = TestBed.createComponent(GestionProveedores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
