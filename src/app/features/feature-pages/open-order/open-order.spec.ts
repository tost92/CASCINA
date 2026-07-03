import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenOrder } from './open-order';

describe('OpenOrder', () => {
  let component: OpenOrder;
  let fixture: ComponentFixture<OpenOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenOrder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
