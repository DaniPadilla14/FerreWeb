import { TestBed } from '@angular/core/testing';

import { SHManuales } from './s-h-manuales';

describe('SHManuales', () => {
  let service: SHManuales;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SHManuales);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
