import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturePages } from './feature-pages';

describe('FeaturePages', () => {
  let component: FeaturePages;
  let fixture: ComponentFixture<FeaturePages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturePages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeaturePages);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
