// src/features/products/types/index.ts

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  is_active: boolean;
  image: string; // URL to the image
  stock: number; // Changed to required based on user request
}

export interface ProductListResponse {
  success: boolean;
  message: string;
  data: {
    products: Product[];
    totalData: number;
    page: number;
    pageSize: number;
  };
}

export interface ProductSingleResponse {
  success: boolean;
  message: string;
  data: Product;
}

export interface ProductCreateUpdateResponse {
  success: boolean;
  message: string;
  data: Product;
}

export interface ProductDeleteResponse {
  success: boolean;
  message: string;
  data: null;
}