// src/features/stock-management/pages/StockManagementPage.tsx
import React, { useState, useCallback, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';
import { useStockStore } from '../store/stock';
import type { StockUpdatePayload } from '../types';
import { cn } from '@/lib/utils';
import { toast } from 'react-hot-toast';
import { getProducts } from '../../products/api/products';
import type { Product } from '../../products/types';

const StockManagementPage: React.FC = () => {
  const { loading, error, currentStock, updateStock, clearState } = useStockStore();

  const [productId, setProductId] = useState('');
  const [quantityChange, setQuantityChange] = useState<number>(0);
  const [type, setType] = useState<'inbound' | 'outbound'>('inbound');
  const [remarks, setRemarks] = useState('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllProducts = async () => {
      setProductsLoading(true);
      setProductsError(null);

      try {
        const response = await getProducts(1, 999, '');
        if (response.success) {
          setProducts(response.data.products);
          if (response.data.products.length > 0 && !productId) {
            setProductId(response.data.products[0].id);
          }
        } else {
          setProductsError(response.message);
        }
      } catch (err: any) {
        setProductsError(err.message || 'Failed to fetch products list.');
      } finally {
        setProductsLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  useEffect(() => {
    if (products.length > 0 && !productId) {
      setProductId(products[0].id);
    }
  }, [products, productId]);

  const validateForm = (): boolean => {
    const errors: { [key: string]: string } = {};

    if (!productId) errors.productId = 'Product ID is required.';
    if (quantityChange <= 0) errors.quantityChange = 'Quantity change must be greater than 0.';
    if (!type) errors.type = 'Type is required.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    clearState();

    if (!validateForm()) {
      toast.error('Please correct the form errors.');
      return;
    }

    const payload: StockUpdatePayload = {
      product_id: productId,
      quantity: quantityChange,
      type,
      remarks: remarks || undefined,
    };

    const success = await updateStock(payload);
    if (success) {
      toast.success('Stock updated successfully!');
      setQuantityChange(0);
      setRemarks('');
      setFormErrors({});
    } else {
      toast.error(error || 'Failed to update stock.');
    }
  }, [productId, quantityChange, type, remarks, updateStock, clearState, error, validateForm]);

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl md:text-2xl">Stock Management</CardTitle>
          <p className="text-sm text-muted-foreground">Update product stock levels.</p>
        </CardHeader>

        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {productsError && (
            <Alert variant="destructive" className="mb-4">
              <AlertTitle>Error fetching products</AlertTitle>
              <AlertDescription>{productsError}</AlertDescription>
            </Alert>
          )}

          {currentStock !== null && (
            <Alert className="mb-4">
              <AlertTitle>Success!</AlertTitle>
              <AlertDescription>
                Stock updated for Product ID: {productId}. Current stock: {currentStock}
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="grid gap-4">

            {/* PRODUCT SELECT */}
            <div className="grid gap-2">
              <Label htmlFor="productId">Product</Label>

              {productsLoading ? (
                <p>Loading products...</p>
              ) : (
                <select
                  id="productId"
                  value={productId}
                  onChange={(e) => {
                    setProductId(e.target.value);
                    if (formErrors.productId) setFormErrors(prev => ({ ...prev, productId: '' }));
                  }}
                  className={cn(
                    "border rounded-md px-3 py-2 bg-white text-sm focus:ring-2 focus:ring-primary focus:outline-none",
                    { "border-red-500": formErrors.productId }
                  )}
                >
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} ({String(product.id).slice(0, 8)}…)
                    </option>
                  ))}
                </select>
              )}

              {formErrors.productId && <p className="text-sm text-red-500">{formErrors.productId}</p>}
            </div>

            {/* QUANTITY */}
            <div className="grid gap-2">
              <Label htmlFor="quantityChange">Quantity Change</Label>
              <Input
                id="quantityChange"
                type="number"
                value={quantityChange}
                onChange={(e) => {
                  setQuantityChange(parseFloat(e.target.value));
                  if (formErrors.quantityChange) setFormErrors(prev => ({ ...prev, quantityChange: '' }));
                }}
                className={cn({ "border-red-500": formErrors.quantityChange })}
              />
              {formErrors.quantityChange && <p className="text-sm text-red-500">{formErrors.quantityChange}</p>}
            </div>

            {/* TYPE SELECT */}
            <div className="grid gap-2">
              <Label htmlFor="type">Type</Label>

              <select
                id="type"
                value={type}
                onChange={(e) => {
                  setType(e.target.value as 'inbound' | 'outbound');
                  if (formErrors.type) setFormErrors(prev => ({ ...prev, type: '' }));
                }}
                className={cn(
                  "border rounded-md px-3 py-2 bg-white text-sm focus:ring-2 focus:ring-primary focus:outline-none",
                  { "border-red-500": formErrors.type }
                )}
              >
                <option value="inbound">Inbound</option>
                <option value="outbound">Outbound</option>
              </select>

              {formErrors.type && <p className="text-sm text-red-500">{formErrors.type}</p>}
            </div>

            {/* REMARKS */}
            <div className="grid gap-2">
              <Label htmlFor="remarks">Remarks (Optional)</Label>
              <Textarea
                id="remarks"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="e.g., received from supplier, sold to customer"
              />
            </div>

            <Button type="submit" disabled={loading || productsLoading}>
              {loading ? 'Updating Stock...' : 'Update Stock'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default StockManagementPage;
