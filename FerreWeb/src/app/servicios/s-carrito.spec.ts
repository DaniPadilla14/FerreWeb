import { TestBed } from '@angular/core/testing';

import { SCarrito } from './s-carrito';

describe('SCarrito', () => {
  let service: SCarrito;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SCarrito);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
