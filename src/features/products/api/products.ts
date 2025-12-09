// src/features/products/api/products.ts
import api from '../../../app/services/api';
import type { ProductCreateUpdateResponse, ProductDeleteResponse, ProductListResponse, ProductSingleResponse } from '../types';

export const getProducts = async (page: number, pageSize: number, search: string): Promise<ProductListResponse> => {
  const params = { page, pageSize, search };
  const response = await api.get('/products', { params });
  return response.data;
};

export const getProductById = async (id: string): Promise<ProductSingleResponse> => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const createProduct = async (productData: FormData): Promise<ProductCreateUpdateResponse> => {
  // Assuming productData is already a FormData object for multipart/form-data
  const response = await api.post('/products', productData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const updateProduct = async (id: string, productData: FormData): Promise<ProductCreateUpdateResponse> => {
  // Assuming productData is already a FormData object for multipart/form-data
  const response = await api.put(`/products/${id}`, productData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const deleteProduct = async (id: string): Promise<ProductDeleteResponse> => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
