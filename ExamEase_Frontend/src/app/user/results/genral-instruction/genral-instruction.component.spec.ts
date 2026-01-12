import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenralInstructionComponent } from './genral-instruction.component';

describe('GenralInstructionComponent', () => {
  let component: GenralInstructionComponent;
  let fixture: ComponentFixture<GenralInstructionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenralInstructionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GenralInstructionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
