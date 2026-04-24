import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { GestionCategorias } from './gestion-categorias';
import { Categorias } from '../../servicios/categorias';

describe('GestionCategorias', () => {
  let component: GestionCategorias;
  let fixture: ComponentFixture<GestionCategorias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionCategorias],
      providers: [provideRouter([])],
    })
    .compileComponents();

    TestBed.overrideProvider(Categorias, {
      useValue: {
        obtenerCategorias: () => of([]),
      },
    });

    fixture = TestBed.createComponent(GestionCategorias);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
