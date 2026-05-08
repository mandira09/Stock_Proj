import { TestBed } from '@angular/core/testing';

import { SystemManagerService } from './SystemManager-service';
describe('OrganizationService', () => {
  let service: SystemManagerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SystemManagerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
