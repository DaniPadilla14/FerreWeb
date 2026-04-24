import { TestBed } from '@angular/core/testing';

import { SHElectricas } from './s-h-electricas';

describe('SHElectricas', () => {
  let service: SHElectricas;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SHElectricas);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
