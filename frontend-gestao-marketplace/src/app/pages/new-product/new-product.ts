import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { INewProductRequest } from '../interfaces/product';
import { ProductService } from '../../services/product.service';
import { take } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-product',
  imports: [ReactiveFormsModule],
  templateUrl: './new-product.html',
  styleUrl: './new-product.css',
})
export class NewProduct implements OnInit {
  productForm!: FormGroup;
  productImageBase64: string = '';
  successMessage: string = '';
  private readonly formBuilder = inject(FormBuilder);
  private readonly _productService = inject(ProductService);
  private readonly _router = inject(Router);

  ngOnInit() {
    this.productForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      price: [0, [Validators.required, Validators.min(0)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      category: ['', Validators.required],
    });
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.convertFileToBase64(file);
    }
  }

  saveProduct() {
    if (this.productForm.invalid || !this.productImageBase64) return;

    const payload: INewProductRequest = {
      ...this.productForm.value,
      imageBase64: this.productImageBase64,
    }

    this._productService.saveProduct(payload).pipe(take(1)).subscribe({
      next: (response) => {
        this.successMessage = response.message;
        this.productForm.reset();
        this.productImageBase64 = '';
      },
    });
  }

  convertFileToBase64(file: File) {
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.productImageBase64 = e.target.result as string;
    };

    reader.onerror = (_) => {
      this.productImageBase64 = '';
    };
    reader.readAsDataURL(file);
  }

  backToProducts() {
    this._router.navigate(['/products']);
    this.productForm.reset();
  }
}
