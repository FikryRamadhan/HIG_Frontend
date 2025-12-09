// src/features/stock-management/api/stock.ts
import api from '../../../app/services/api';
import type { StockUpdatePayload, StockUpdateResponse } from '../types';

export const updateProductStock = async (payload: StockUpdatePayload): Promise<StockUpdateResponse> => {
  const response = await api.post('/stock/update', payload);
  return response.data;
};
