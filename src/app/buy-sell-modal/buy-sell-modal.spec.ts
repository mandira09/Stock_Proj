import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuySellModal } from './buy-sell-modal';

describe('BuySellModal', () => {
  let component: BuySellModal;
  let fixture: ComponentFixture<BuySellModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuySellModal],
    }).compileComponents();

    fixture = TestBed.createComponent(BuySellModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
