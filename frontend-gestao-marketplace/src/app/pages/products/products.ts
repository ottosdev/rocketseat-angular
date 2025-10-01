import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { take } from 'rxjs';
import { IProduct, IProductResponse } from '../interfaces/product';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [ReactiveFormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private readonly _productService = inject(ProductService);
  private readonly _formBuilder = inject(FormBuilder);
  products: IProduct[] = [];
  filteredProducts: IProduct[] = [];
  filterForm!: FormGroup;

  ngOnInit() {
    this.fetchProducts();
    this.initFilterForm();
  }

  private initFilterForm() {
    this.filterForm = this._formBuilder.group({
      title: [''],
      status: [''],
    });
  }

  fetchProducts() {
    this._productService
      .getProducts()
      .pipe(take(1))
      .subscribe({
        next: (response) => {
          this.products = response.data;
          this.filteredProducts = response.data;
        },
      });
  }

  filterProducts() {
    const payload = this.filterForm.value;

    this.filteredProducts = this.products.filter(
      (product) =>
        (!payload.title || product.title.toLowerCase().includes(payload.title.toLowerCase())) &&
        (!payload.status || product.status === payload.status)
    );
  }

  clearFilter() {
    this.filterForm.reset();
    this.filteredProducts = this.products;
    this.filterForm.get('status')?.setValue('');
  }
}
