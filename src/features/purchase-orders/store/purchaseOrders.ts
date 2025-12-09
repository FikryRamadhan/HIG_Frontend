// src/features/purchase-orders/store/purchaseOrders.ts
import { create } from 'zustand';
import { createPurchase, cancelPurchase, getPurchases } from '../api/purchaseOrders';
import type { PurchaseOrder, CreatePurchasePayload, CancelPurchasePayload } from '../types';

interface PurchaseOrderState {
  purchases: PurchaseOrder[];
  loading: boolean;
  error: string | null;
  page: number;
  pageSize: number;
  search: string;
  totalData: number;
  fetchPurchases: () => Promise<void>;
  createPurchaseOrder: (payload: CreatePurchasePayload) => Promise<boolean>;
  cancelPurchaseOrder: (id: string, payload: CancelPurchasePayload) => Promise<boolean>;
  setPage: (page: number) => void;
  setPageSize: (pageSize: number) => void;
  setSearch: (search: string) => void;
}

export const usePurchaseOrderStore = create<PurchaseOrderState>((set, get) => ({
  purchases: [],
  loading: false,
  error: null,
  page: 1,
  pageSize: 10,
  search: '',
  totalData: 0,

  fetchPurchases: async () => {
    set({ loading: true, error: null });
    try {
      const { page, pageSize, search } = get();
      const response = await getPurchases(page, pageSize, search);
      if (response.success) {
        set({ purchases: response.data.purchases, totalData: response.data.totalData });
      } else {
        set({ error: response.message });
      }
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch purchase orders' });
    } finally {
      set({ loading: false });
    }
  },

  createPurchaseOrder: async (payload: CreatePurchasePayload) => {
    set({ loading: true, error: null });
    try {
      const response = await createPurchase(payload);
      if (response.success) {
        get().fetchPurchases(); // Refresh list
        return true;
      } else {
        set({ error: response.message });
        return false;
      }
    } catch (err: any) {
      set({ error: err.message || 'Failed to create purchase order' });
      return false;
    } finally {
      set({ loading: false });
    }
  },

  cancelPurchaseOrder: async (id: string, payload: CancelPurchasePayload) => {
    set({ loading: true, error: null });
    try {
      const response = await cancelPurchase(id, payload);
      if (response.success) {
        get().fetchPurchases(); // Refresh list
        return true;
      } else {
        set({ error: response.message });
        return false;
      }
    } catch (err: any) {
      set({ error: err.message || 'Failed to cancel purchase order' });
      return false;
    } finally {
      set({ loading: false });
    }
  },

  setPage: (page: number) => {
    set({ page });
    get().fetchPurchases();
  },

  setPageSize: (pageSize: number) => {
    set({ pageSize });
    get().fetchPurchases();
  },

  setSearch: (search: string) => {
    set({ search, page: 1 }); // Reset to first page on search
    get().fetchPurchases();
  },
}));
