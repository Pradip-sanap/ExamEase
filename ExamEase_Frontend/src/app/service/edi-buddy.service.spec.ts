import { TestBed } from '@angular/core/testing';

import { EdiBuddyService } from './edi-buddy.service';

describe('EdiBuddyService', () => {
  let service: EdiBuddyService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EdiBuddyService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
