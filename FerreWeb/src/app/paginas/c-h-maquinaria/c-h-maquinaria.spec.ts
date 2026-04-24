import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CHMaquinaria } from './c-h-maquinaria';

describe('CHMaquinaria', () => {
  let component: CHMaquinaria;
  let fixture: ComponentFixture<CHMaquinaria>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CHMaquinaria]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CHMaquinaria);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
