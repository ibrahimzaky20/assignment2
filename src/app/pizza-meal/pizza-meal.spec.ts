import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PizzaMeal } from './pizza-meal';

describe('PizzaMeal', () => {
  let component: PizzaMeal;
  let fixture: ComponentFixture<PizzaMeal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PizzaMeal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PizzaMeal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
