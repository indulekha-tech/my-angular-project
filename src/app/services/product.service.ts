import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Product, Category, ProductData } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private jsonUrl = 'assets/data/products.json';
  private selectedCategorySubject = new BehaviorSubject<string>('all');
  selectedCategory$ = this.selectedCategorySubject.asObservable();

  constructor(private http: HttpClient) {}

  getProductData(): Observable<ProductData> {
    return this.http.get<ProductData>(this.jsonUrl);
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<ProductData>(this.jsonUrl).pipe(
      map(data => data.products)
    );
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<ProductData>(this.jsonUrl).pipe(
      map(data => data.categories)
    );
  }

  getFeaturedProducts(): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => products.filter(p => p.featured))
    );
  }

  getProductsByCategory(categoryId: string): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => {
        if (categoryId === 'all') {
          return products;
        }
        return products.filter(p => p.category === categoryId);
      })
    );
  }

  searchProducts(searchTerm: string): Observable<Product[]> {
    return this.getProducts().pipe(
      map(products => 
        products.filter(p => 
          p.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    );
  }

  setSelectedCategory(categoryId: string): void {
    this.selectedCategorySubject.next(categoryId);
  }
}