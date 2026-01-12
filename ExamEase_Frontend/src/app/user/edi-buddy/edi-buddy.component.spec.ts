import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EdiBuddyComponent } from './edi-buddy.component';

describe('EdiBuddyComponent', () => {
  let component: EdiBuddyComponent;
  let fixture: ComponentFixture<EdiBuddyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EdiBuddyComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(EdiBuddyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
