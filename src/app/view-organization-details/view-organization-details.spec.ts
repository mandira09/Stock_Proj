import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewOrganizationDetails } from './view-organization-details';

describe('ViewOrganizationDetails', () => {
  let component: ViewOrganizationDetails;
  let fixture: ComponentFixture<ViewOrganizationDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewOrganizationDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewOrganizationDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
