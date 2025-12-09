// src/features/purchase-orders/api/purchaseOrders.ts
import api from '../../../app/services/api';
import type { CreatePurchasePayload, CancelPurchasePayload, PurchaseResponse, PurchaseListResponse } from '../types';

export const createPurchase = async (payload: CreatePurchasePayload): Promise<PurchaseResponse> => {
  const response = await api.post('/purchases', payload);
  return response.data;
};

export const cancelPurchase = async (id: string, payload: CancelPurchasePayload): Promise<PurchaseResponse> => {
  const response = await api.put(`/purchases/cancel/${id}`, payload);
  return response.data;
};

// Assuming an endpoint to get a list of purchases exists based on PurchaseListResponse interface
export const getPurchases = async (page: number, pageSize: number, search: string): Promise<PurchaseListResponse> => {
  const params = { page, pageSize, search };
  const response = await api.get('/purchases', { params });
  return response.data;
};
