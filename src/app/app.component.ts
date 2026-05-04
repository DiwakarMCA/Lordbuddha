import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AnnouncementBarComponent } from './components/announcement-bar/announcement-bar.component';
import { HeaderComponent } from './components/header/header.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ImageSliderComponent } from './components/image-slider/image-slider.component';
import { AboutCollegeComponent } from './components/about-college/about-college.component';
import { NewsTickerComponent } from './components/news-ticker/news-ticker.component';
import { TestimonialComponent } from './components/testimonial/testimonial.component';
import { FooterComponent } from "./components/footer/footer.component";




@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AnnouncementBarComponent,
    HeaderComponent,
    NavbarComponent,
    // ImageSliderComponent,
    // AboutCollegeComponent,
    // NewsTickerComponent,
    // TestimonialComponent,
    FooterComponent,
    RouterOutlet
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Lord-buddha';
}
