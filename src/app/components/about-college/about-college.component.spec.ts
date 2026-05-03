import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutCollegeComponent } from './about-college.component';

describe('AboutCollegeComponent', () => {
  let component: AboutCollegeComponent;
  let fixture: ComponentFixture<AboutCollegeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutCollegeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutCollegeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
