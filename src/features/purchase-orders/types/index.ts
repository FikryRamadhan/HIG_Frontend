// src/features/purchase-orders/types/index.ts

export interface PurchaseOrder {
  id: string;
  product_id: string;
  quantity: number;
  customer_name: string;
  total_price: number;
  price_at_purchase: number; // Price of a single unit at the time of purchase.
  user_id: string; // ID of the user making the purchase.
  status: 'completed' | 'canceled'; // Based on the cancel endpoint
  // Assuming created_at and updated_at might be returned by the backend
  created_at?: string;
  updated_at?: string;
  product: {
    name: string;
    description: string;
    price: number;
    // Add other product fields if necessary
  },
  user: {
    name: string;
    email: string;
    // Add other user fields if necessary
  }
}

export interface CreatePurchasePayload {
  product_id: string;
  quantity: number;
  customer_name: string;
  total_price: number;
  price_at_purchase: number;
  user_id: string;
}

export interface CancelPurchasePayload {
  reason: string;
}

export interface PurchaseResponse { // For create, get single
  success: boolean;
  message: string;
  data: PurchaseOrder;
}

export interface PurchaseListResponse { // Assuming a GET /api/purchases endpoint might exist for listing
  success: boolean;
  message: string;
  data: {
    purchases: PurchaseOrder[];
    totalData: number;
    page: number;
    pageSize: number;
  };
}
