import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductCardComponent } from '../product-card/product-card.component';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  featuredProducts: Product[] = [];
  isLoading = true;
  selectedCategory = 'all';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
    
    // Subscribe to category changes
    this.productService.selectedCategory$.subscribe(categoryId => {
      this.selectedCategory = categoryId;
      this.filterProducts(categoryId);
    });
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products;
        console.log("print product list",this.products)
        this.filteredProducts = products;
        console.log("print filterred product list",this.filterProducts)
        this.featuredProducts = products.filter(p => p.featured);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.isLoading = false;
      }
    });
  }

  filterProducts(categoryId: string): void {
    if (categoryId === 'all') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p => p.category === categoryId);
    }
  }

  onCategorySelected(categoryId: string): void {
    this.filterProducts(categoryId);
  }
}