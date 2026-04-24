import { TestBed } from '@angular/core/testing';

import { SHMaquinaria } from './s-h-maquinaria';

describe('SHMaquinaria', () => {
  let service: SHMaquinaria;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SHMaquinaria);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
