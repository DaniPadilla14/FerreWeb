import { TestBed } from '@angular/core/testing';

import { SHFijacion } from './s-h-fijacion';

describe('SHFijacion', () => {
  let service: SHFijacion;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SHFijacion);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
