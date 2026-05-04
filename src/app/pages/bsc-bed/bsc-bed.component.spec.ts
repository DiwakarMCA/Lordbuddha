import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BscBedComponent } from './bsc-bed.component';

describe('BscBedComponent', () => {
  let component: BscBedComponent;
  let fixture: ComponentFixture<BscBedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BscBedComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BscBedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
