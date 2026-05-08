import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateStocks } from './create-stocks';

describe('CreateStocks', () => {
  let component: CreateStocks;
  let fixture: ComponentFixture<CreateStocks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateStocks],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateStocks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
