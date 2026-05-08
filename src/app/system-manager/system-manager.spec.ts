import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemManager } from './system-manager';

describe('SystemManager', () => {
  let component: SystemManager;
  let fixture: ComponentFixture<SystemManager>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemManager],
    }).compileComponents();

    fixture = TestBed.createComponent(SystemManager);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
