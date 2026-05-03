import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-image-slider',
  imports: [],
  templateUrl: './image-slider.component.html',
  styleUrl: './image-slider.component.css',
})
export class ImageSliderComponent implements OnInit {
  images: string[] = [
    'assets/LordBuddha-College1.png',
    'assets/Lord Buddha-2.png',
    'assets/banner7.jpg',
  ];

  currentIndex = 0;

  ngOnInit(): void {
    setInterval(() => {
      this.next();
    }, 10000); // 10sec auto slide
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prev() {
    this.currentIndex =
      (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
}
