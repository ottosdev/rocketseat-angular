import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { INewProductRequest, IProductResponse } from '../pages/interfaces/product';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private readonly _httpClient = inject(HttpClient);
  private readonly _apiUrl = environment.apiUrl;

  saveProduct(payload: INewProductRequest) {
    return this._httpClient.post<IProductResponse>(`${this._apiUrl}/products`, payload);
  }

  getProducts() {
    return this._httpClient.get<IProductResponse>(`${this._apiUrl}/products`);
  }

}
