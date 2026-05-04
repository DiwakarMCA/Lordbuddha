import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaBedComponent } from './ba-bed.component';

describe('BaBedComponent', () => {
  let component: BaBedComponent;
  let fixture: ComponentFixture<BaBedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaBedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaBedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
