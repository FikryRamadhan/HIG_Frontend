// src/features/stock-management/store/stock.ts
import { create } from 'zustand';
import { updateProductStock } from '../api/stock';
import type { StockUpdatePayload } from '../types';

interface StockState {
  loading: boolean;
  error: string | null;
  currentStock: number | null;
  updateStock: (payload: StockUpdatePayload) => Promise<boolean>;
  clearState: () => void;
}

export const useStockStore = create<StockState>((set) => ({
  loading: false,
  error: null,
  currentStock: null,

  updateStock: async (payload: StockUpdatePayload) => {
    set({ loading: true, error: null });
    try {
      const response = await updateProductStock(payload);
      if (response.success) {
        set({ currentStock: response.data.current_stock });
        return true;
      } else {
        set({ error: response.message });
        return false;
      }
    } catch (err: any) {
      set({ error: err.message || 'Failed to update stock' });
      return false;
    } finally {
      set({ loading: false });
    }
  },

  clearState: () => {
    set({ loading: false, error: null, currentStock: null });
  }
}));
