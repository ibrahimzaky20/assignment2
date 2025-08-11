import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeafoodMeal } from './seafood-meal';

describe('SeafoodMeal', () => {
  let component: SeafoodMeal;
  let fixture: ComponentFixture<SeafoodMeal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeafoodMeal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeafoodMeal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
