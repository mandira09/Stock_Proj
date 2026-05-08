import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewAdminDetails } from './view-admin-details';

describe('ViewAdminDetails', () => {
  let component: ViewAdminDetails;
  let fixture: ComponentFixture<ViewAdminDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewAdminDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewAdminDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
