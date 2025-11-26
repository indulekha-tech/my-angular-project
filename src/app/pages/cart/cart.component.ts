import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/product.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice: number = 0;
  shippingCost: number = 0;
  tax: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.calculateTotals();
    });
  }

  calculateTotals(): void {
    this.totalPrice = this.cartService.getTotalPrice();
    
    // Calculate shipping (free if total > $100)
    this.shippingCost = this.totalPrice > 100 ? 0 : 15;
    
    // Calculate tax (8%)
    this.tax = this.totalPrice * 0.08;
  }

  getSubtotal(): number {
    return this.totalPrice;
  }

  getGrandTotal(): number {
    return this.totalPrice + this.shippingCost + this.tax;
  }

  updateQuantity(productId: number, change: number): void {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item) {
      const newQuantity = item.quantity + change;
      if (newQuantity > 0) {
        this.cartService.updateQuantity(productId, newQuantity);
      }
    }
  }

  removeItem(productId: number): void {
    if (confirm('Are you sure you want to remove this item from cart?')) {
      this.cartService.removeFromCart(productId);
    }
  }

  clearCart(): void {
    if (confirm('Are you sure you want to clear the entire cart?')) {
      this.cartService.clearCart();
    }
  }

  continueShopping(): void {
    // Navigation will be handled by routerLink
  }
}