import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageStocks } from './manage-stocks';

describe('ManageStocks', () => {
  let component: ManageStocks;
  let fixture: ComponentFixture<ManageStocks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManageStocks],
    }).compileComponents();

    fixture = TestBed.createComponent(ManageStocks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
