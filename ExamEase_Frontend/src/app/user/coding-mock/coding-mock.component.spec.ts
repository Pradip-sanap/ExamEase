import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodingMockComponent } from './coding-mock.component';

describe('CodingMockComponent', () => {
  let component: CodingMockComponent;
  let fixture: ComponentFixture<CodingMockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CodingMockComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CodingMockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
