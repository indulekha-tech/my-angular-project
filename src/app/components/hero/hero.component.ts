import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  heroSlides = [
    {
      title: 'THE BEST PLACE TO PLAY',
      subtitle: 'Xbox Consoles',
      description: 'Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.',
      buttonText: 'Shop Now',
      image: 'assets/images/hero-xbox.png',
      bgColor: '#2b2f32'
    }
  ];

  currentSlide = 0;
}