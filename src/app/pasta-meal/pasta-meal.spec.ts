import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PastaMeal } from './pasta-meal';

describe('PastaMeal', () => {
  let component: PastaMeal;
  let fixture: ComponentFixture<PastaMeal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PastaMeal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PastaMeal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
