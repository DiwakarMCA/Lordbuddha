import { Component } from '@angular/core';

import { ImageSliderComponent } from '../../components/image-slider/image-slider.component';
import { AboutCollegeComponent } from '../../components/about-college/about-college.component';
import { NewsTickerComponent } from '../../components/news-ticker/news-ticker.component';
import { TestimonialComponent } from '../../components/testimonial/testimonial.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    ImageSliderComponent,
    AboutCollegeComponent,
    NewsTickerComponent,
    TestimonialComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {}