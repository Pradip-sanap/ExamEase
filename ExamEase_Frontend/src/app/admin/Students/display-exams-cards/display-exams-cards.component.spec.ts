import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayExamsCardsComponent } from './display-exams-cards.component';

describe('DisplayExamsCardsComponent', () => {
  let component: DisplayExamsCardsComponent;
  let fixture: ComponentFixture<DisplayExamsCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DisplayExamsCardsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DisplayExamsCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
