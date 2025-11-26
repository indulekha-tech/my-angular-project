import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  email = '';
  currentYear = new Date().getFullYear();

  onSubscribe(): void {
    if (this.email) {
      console.log('Subscribing email:', this.email);
      alert('Thank you for subscribing!');
      this.email = '';
    }
  }
}