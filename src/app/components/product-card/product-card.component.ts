import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  isAddedToCart = false;

  constructor(private cartService: CartService) {}

  addToCart(): void {
    this.cartService.addToCart(this.product, 1);
    this.isAddedToCart = true;
    
    // Reset the button state after 2 seconds
    setTimeout(() => {
      this.isAddedToCart = false;
    }, 2000);
  }

  getBadgeClass(): string {
    if (!this.product.badge) return '';
    
    const badgeLower = this.product.badge.toLowerCase();
    if (badgeLower === 'sale') return 'badge-sale';
    if (badgeLower === 'hot') return 'badge-hot';
    if (badgeLower === 'best deals') return 'badge-best';
    return 'badge-default';
  }

  getStarArray(): number[] {
    return Array(5).fill(0).map((_, i) => i + 1);
  }

  isStarFilled(star: number): boolean {
    return star <= Math.floor(this.product.rating);
  }

  isStarHalf(star: number): boolean {
    return star === Math.ceil(this.product.rating) && this.product.rating % 1 !== 0;
  }
}