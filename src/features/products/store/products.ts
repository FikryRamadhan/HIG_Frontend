// src/features/products/store/products.ts
import { create } from 'zustand';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api/products';
import type { Product } from '../types';
import { AxiosError } from 'axios';

interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
  page: number;
  pageSize: number;
  search: string;
  totalData: number;
  fetchProducts: () => Promise<void>;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  setSearch: (search: string) => void;
  addProduct: (productData: FormData) => Promise<boolean>;
  editProduct: (id: string, productData: FormData) => Promise<boolean>;
  removeProduct: (id: string) => Promise<boolean>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loading: false,
  error: null,
  page: 1,
  pageSize: 10,
  search: '',
  totalData: 0,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const { page, pageSize, search } = get();
      const response = await getProducts(page, pageSize, search);
      if (response.success) {
        set({ products: response.data.products, totalData: response.data.totalData });
      } else {
        set({ error: response.message });
      }
    } catch (err: any) {
      if (err instanceof AxiosError) {
       console.log('Axios error details:', err.response?.data);
      }
      set({ error: err.message || 'Failed to fetch products' });
    } finally {
      set({ loading: false });
    }
  },

  setPage: (page: number) => {
    set({ page });
    get().fetchProducts();
  },

  setPageSize: (pageSize: number) => {
    set({ pageSize });
    get().fetchProducts();
  },

  setSearch: (search: string) => {
    set({ search, page: 1 }); // Reset to first page on search
    get().fetchProducts();
  },

  addProduct: async (productData: FormData) => {
    set({ loading: true, error: null });
    try {
      const response = await createProduct(productData);
      if (response.success) {
        get().fetchProducts(); // Refresh list
        return true;
      } else {
        set({ error: response.message });
        return false;
      }
    } catch (err: any) {
      if (err instanceof AxiosError) {
       console.log('Axios error details:', err.response?.data);
      }
      set({ error: err.message || 'Failed to add product' });
      return false;
    } finally {
      set({ loading: false });
    }
  },

  editProduct: async (id: string, productData: FormData) => {
    set({ loading: true, error: null });
    try {
      const response = await updateProduct(id, productData);
      if (response.success) {
        get().fetchProducts(); // Refresh list
        return true;
      } else {
        set({ error: response.message });
        return false;
      }
    } catch (err: any) {
      if (err instanceof AxiosError) {
       console.log('Axios error details:', err.response?.data);
      }
      set({ error: err.message || 'Failed to update product' });
      return false;
    } finally {
      set({ loading: false });
    }
  },

  removeProduct: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const response = await deleteProduct(id);
      if (response.success) {
        get().fetchProducts(); // Refresh list
        return true;
      } else {
        set({ error: response.message });
        return false;
      }
    } catch (err: any) {
      if (err instanceof AxiosError) {
       console.log('Axios error details:', err.response?.data);
      }
      set({ error: err.message || 'Failed to delete product' });
      return false;
    } finally {
      set({ loading: false });
    }
  },
}));
