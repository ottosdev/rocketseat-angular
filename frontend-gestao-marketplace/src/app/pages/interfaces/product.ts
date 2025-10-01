export interface INewProductRequest {
  title: string;
  price: number;
  description: string;
  category: string;
  imageBase64: string;
}

export interface IProductResponse {
  message: string;
  data: Array<{
    id: number;
    title: string;
    description: string;
    category: string;
    imageBase64: string;
    status: string;
    price: number;
  }>;
}

export interface IProduct {
    id: number;
    title: string;
    description: string;
    category: string;
    imageBase64: string;
    status: string;
        price: number;
}
