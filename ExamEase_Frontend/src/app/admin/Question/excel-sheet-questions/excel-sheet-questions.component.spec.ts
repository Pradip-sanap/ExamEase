import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExcelSheetQuestionsComponent } from './excel-sheet-questions.component';

describe('ExcelSheetQuestionsComponent', () => {
  let component: ExcelSheetQuestionsComponent;
  let fixture: ComponentFixture<ExcelSheetQuestionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExcelSheetQuestionsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ExcelSheetQuestionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
