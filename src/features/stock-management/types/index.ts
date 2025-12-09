// src/features/stock-management/types/index.ts

export interface StockUpdatePayload {
  product_id: string;
  quantity: number;
  type: 'inbound' | 'outbound';
  remarks?: string;
}

export interface StockUpdateResponse {
  success: boolean;
  message: string;
  data: {
    product_id: string;
    current_stock: number;
  };
}
