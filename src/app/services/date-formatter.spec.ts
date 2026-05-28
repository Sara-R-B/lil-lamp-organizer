import { TestBed } from '@angular/core/testing';

import { DateFormatter } from './date-formatter';

describe('DateFormatter', () => {
  let service: DateFormatter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DateFormatter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
