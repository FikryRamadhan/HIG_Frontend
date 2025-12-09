// src/features/purchase-orders/pages/PurchaseOrderPage.tsx
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { usePurchaseOrderStore } from '../store/purchaseOrders';
import { useAuthStore } from '../../../app/store/auth'; // To get logged-in user ID
import { type PurchaseOrder } from '../types';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, Search, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { toast } from 'react-hot-toast';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { getProducts } from '../../products/api/products';
import { type Product } from '../../products/types';





const PurchaseOrderPage: React.FC = () => {
  const {
    purchases,
    loading,
    error,
    page,
    pageSize,
    search,
    totalData,
    fetchPurchases,
    createPurchaseOrder,
    cancelPurchaseOrder,
    setPage,
    setSearch,
  } = usePurchaseOrderStore();
  const { user } = useAuthStore(); // Get logged-in user

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  const [purchaseToCancel, setPurchaseToCancel] = useState<PurchaseOrder | null>(null);
  const [cancelReason, setCancelReason] = useState('');

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProductId, setSelectedProductId] = useState('');

  const [quantity, setQuantity] = useState<number>(0);
  const [customerName, setCustomerName] = useState('');
  const [totalPrice, setTotalPrice] = useState<number>(0);
  const [priceAtPurchase, setPriceAtPurchase] = useState<number>(0);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [apiError, setApiError] = useState<string | null>(null);



  useEffect(() => {
    fetchPurchases();
  }, [page, pageSize, search, fetchPurchases]);

  // Fetch products on component mount

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const response = await getProducts(1, 9999, ''); // Fetch all products, assuming 9999 is enough for now
        if (response.success) {
          setProducts(response.data.products);
          console.log('Fetched products:', response.data.products);
                    if (response.data.products.length > 0) {
                      if (!selectedProductId) { // Only set if no product is currently selected
                        const firstProduct = response.data.products[0];
                        setSelectedProductId(firstProduct.id);
                                                setPriceAtPurchase(firstProduct.price);
                      }
                    } else {
                      console.log('No products found after fetching.');
                    }        } else {
          toast.error(response.message);
          console.error('Failed to fetch products:', response.message); // Add console error
        }
      } catch (err: any) {
        toast.error('Failed to fetch products: ' + err.message);
        console.error('Failed to fetch products (exception):', err); // Add console error
      }
    };
    fetchAllProducts();
  }, []);

  // Auto-calculate totalPrice whenever quantity or priceAtPurchase changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    setTotalPrice(quantity * priceAtPurchase);
  }, [quantity, priceAtPurchase]);


  const validateForm = (): boolean => {
    const errors: { [key: string]: string } = {};
    if (!selectedProductId) errors.selectedProductId = 'Product is required.';
    if (quantity <= 0) errors.quantity = 'Quantity must be greater than 0.';
    if (!customerName) errors.customerName = 'Customer Name is required.';
    // totalPrice is now auto-calculated, so no direct validation needed, but we ensure it's not zero if quantity > 0
    if (quantity > 0 && totalPrice <= 0) errors.totalPrice = 'Total Price cannot be zero or negative with positive quantity.';
    if (priceAtPurchase <= 0) errors.priceAtPurchase = 'Price at Purchase must be greater than 0.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const resetForm = useCallback(() => {
    setSelectedProductId('');

    setQuantity(0);
    setCustomerName('');
    setTotalPrice(0);
    setPriceAtPurchase(0);
    setFormErrors({});
    setApiError(null);
  }, []);

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validateForm()) {
      toast.error('Please correct the form errors.');
      return;
    }

    if (!user?.id) {
      toast.error('User not logged in. Cannot create purchase order.');
      return;
    }

    try {
      const success = await createPurchaseOrder({
        product_id: selectedProductId,
        quantity,
        customer_name: customerName,
        total_price: totalPrice,
        price_at_purchase: priceAtPurchase,
        user_id: user.id.toString(), // Assuming user.id is number, convert to string if API expects string UUID
      });
      if (success) {
        toast.success('Purchase order created successfully!');
        setIsFormOpen(false);
        resetForm();
      } else {
        toast.error(error || 'Failed to create purchase order.');
      }
    } catch (err: any) {
      setApiError(err.message || 'An unexpected error occurred.');
      toast.error('An unexpected error occurred.');
    }
  };

  const handleCancelConfirm = async () => {
    if (!purchaseToCancel) return;

    try {
      const success = await cancelPurchaseOrder(purchaseToCancel.id, { reason: cancelReason || 'No reason provided' });
      if (success) {
        toast.success(`Purchase order ${purchaseToCancel.id} cancelled successfully.`);
        setIsCancelDialogOpen(false);
        setCancelReason('');
        setPurchaseToCancel(null);
      } else {
        toast.error(error || 'Failed to cancel purchase order.');
      }
    } catch (err: any) {
      setApiError(err.message || 'An unexpected error occurred.');
      toast.error('An unexpected error occurred.');
    }
  };

  const totalPages = useMemo(() => Math.ceil(totalData / pageSize), [totalData, pageSize]);

  const renderPaginationItems = useMemo(() => {
    const items = [];
    const maxPagesToShow = 5;

    const addPageItem = (pageNumber: number) => (
      <PaginationItem key={pageNumber}>
        <PaginationLink
          isActive={pageNumber === page}
          onClick={() => setPage(pageNumber)}
          to={`/dashboard/purchase-orders?page=${pageNumber}&pageSize=${pageSize}&search=${search}`}
        >
          {pageNumber}
        </PaginationLink>
      </PaginationItem>
    );

    items.push(addPageItem(1));

    if (totalPages <= maxPagesToShow) {
      for (let i = 2; i <= totalPages; i++) {
        items.push(addPageItem(i));
      }
    } else {
      const startRange = Math.max(2, page - Math.floor(maxPagesToShow / 2) + 1);
      const endRange = Math.min(totalPages - 1, page + Math.floor(maxPagesToShow / 2) - 1);

      if (startRange > 2) {
        items.push(<PaginationEllipsis key="start-ellipsis" />);
      }

      for (let i = startRange; i <= endRange; i++) {
        items.push(addPageItem(i));
      }

      if (endRange < totalPages - 1) {
        items.push(<PaginationEllipsis key="end-ellipsis" />);
      }

      if (totalPages > 1 && totalPages !== 1) {
        if (!items.find(item => item.key === String(totalPages))) {
          items.push(addPageItem(totalPages));
        }
      }
    }
    return items;
  }, [page, totalPages, setPage, pageSize, search]);

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-6">
      <div className="flex items-center justify-between">
        <h1 className="font-semibold text-lg md:text-2xl">Purchase Orders</h1>
        <Dialog open={isFormOpen} onOpenChange={(open) => {
          setIsFormOpen(open);
          if (!open) resetForm();
        }}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Create Purchase
              </span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Purchase Order</DialogTitle>
              <DialogDescription>
                Fill in the details to create a new purchase order.
              </DialogDescription>
            </DialogHeader>

            {apiError && (
              <Alert variant="destructive" className="mb-4">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{apiError}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleCreateSubmit} className="space-y-4">

              {/* PRODUCT SELECT */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="product" className="text-right">Product</Label>
                              <select
                id="product"
                value={selectedProductId}
                onChange={(e) => {
                  console.log('Selected product ID:', e.target.value);
                  const product = products.find(p => p.id.toString() === e.target.value.toString());
                  if (product) {
                    setSelectedProductId(product.id);

                    setPriceAtPurchase(product.price);
                  } else {
                    setSelectedProductId('');

                    setPriceAtPurchase(0);
                  }
                  if (formErrors.selectedProductId) {
                                          setFormErrors((prev) => ({ ...prev, selectedProductId: '' }));                  }
                }}
                className={cn(
                  "col-span-3 border rounded-md px-3 py-2 bg-white text-sm focus:ring-2 focus:ring-primary focus:outline-none",
                  { "border-red-500": formErrors.selectedProductId }
                )}
              >
                <option value="">Select a product</option>
                {products.map(product => (
                  <option key={product.id} value={product.id.toString()}>
                    {product.name} (Rp. {product.price.toLocaleString()})
                  </option>
                ))}
              </select>
                {formErrors.selectedProductId && <p className="col-span-4 text-sm text-red-500 text-right">{formErrors.selectedProductId}</p>}
              </div>

              {/* QUANTITY */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="quantity" className="text-right">Quantity</Label>
                <Input
                  id="quantity"
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(parseFloat(e.target.value))}
                  className={cn("col-span-3", { "border-red-500": formErrors.quantity })}
                />
                {formErrors.quantity && (
                  <p className="col-span-4 text-sm text-red-500 text-right">
                    {formErrors.quantity}
                  </p>
                )}
              </div>

              {/* CUSTOMER NAME */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="customerName" className="text-right">Customer Name</Label>
                <Input
                  id="customerName"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className={cn(
                    "col-span-3",
                    { "border-red-500": formErrors.customerName }
                  )}
                />
                {formErrors.customerName && (
                  <p className="col-span-4 text-sm text-red-500 text-right">
                    {formErrors.customerName}
                  </p>
                )}
              </div>

              {/* TOTAL PRICE */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="totalPriceDisplay" className="text-right">Total Price</Label>
                <span id="totalPriceDisplay" className="col-span-3 text-left">
                  Rp. {totalPrice.toLocaleString()}
                </span>
                {formErrors.totalPrice && (
                  <p className="col-span-4 text-sm text-red-500 text-right">
                    {formErrors.totalPrice}
                  </p>
                )}
              </div>

              {/* PRICE AT PURCHASE */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="priceAtPurchase" className="text-right">Price at Purchase</Label>
                <Input
                  id="priceAtPurchase"
                  type="number"
                  value={priceAtPurchase}
                  onChange={(e) => setPriceAtPurchase(parseFloat(e.target.value))}
                  className={cn(
                    "col-span-3",
                    { "border-red-500": formErrors.priceAtPurchase }
                  )}
                />
                {formErrors.priceAtPurchase && (
                  <p className="col-span-4 text-sm text-red-500 text-right">
                    {formErrors.priceAtPurchase}
                  </p>
                )}
              </div>

              {/* FOOTER / SUBMIT */}
              <DialogFooter>
                <Button onClick={handleCreateSubmit} disabled={loading} variant="default">
                  {loading ? "Creating..." : "Create Purchase Order"}
                </Button>
              </DialogFooter>

            </form>
          </DialogContent>

        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Purchase Order List</CardTitle>
          <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search purchase orders..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {loading && <p>Loading purchase orders...</p>}
          {error && <p className="text-red-500">{error}</p>}
          {!loading && !error && purchases.length === 0 && (
            <p>No purchase orders found.</p>
          )}
          {!loading && !error && purchases.length > 0 && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Customer Name</TableHead>
                  <TableHead>Total Price</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {purchases.map((purchase) => (
                  <TableRow key={purchase.id}>
                    <TableCell>{purchase.product.name}</TableCell>
                    <TableCell>{purchase.quantity}</TableCell>
                    <TableCell>{purchase.customer_name}</TableCell>
                    <TableCell>Rp. {purchase.total_price.toLocaleString()}</TableCell>
                    <TableCell>{purchase.status}</TableCell>
                    <TableCell className="text-right">
                      {purchase.status !== 'canceled' && (
                        <AlertDialog open={isCancelDialogOpen && purchaseToCancel?.id === purchase.id} onOpenChange={setIsCancelDialogOpen}>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setPurchaseToCancel(purchase)}>
                              <Trash2 className="h-4 w-4" />
                              <span className="ml-1">Cancel</span>
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Cancel Purchase Order?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to cancel purchase order{' '}?
                                This action cannot be undone.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <div className="grid gap-2 py-4">
                              <Label htmlFor="cancelReason">Reason for Cancellation</Label>
                              <Input
                                id="cancelReason"
                                value={cancelReason}
                                onChange={(e) => setCancelReason(e.target.value)}
                                placeholder="Optional reason"
                              />
                            </div>
                            <AlertDialogFooter>
                              <AlertDialogCancel onClick={() => { setIsCancelDialogOpen(false); setPurchaseToCancel(null); setCancelReason(''); }}>
                                Close
                              </AlertDialogCancel>
                              <AlertDialogAction onClick={handleCancelConfirm}>
                                Confirm Cancel
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {
        totalPages > 1 && (
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious
                  onClick={page === 1 ? undefined : () => setPage(page - 1)}
                  to={page === 1 ? '#' : `/dashboard/purchase-orders?page=${page - 1}&pageSize=${pageSize}&search=${search}`}
                  className={page === 1 ? 'pointer-events-none opacity-50' : ''}
                />
              </PaginationItem>
              {renderPaginationItems}
              <PaginationItem>
                <PaginationNext
                  onClick={page === totalPages ? undefined : () => setPage(page + 1)}
                  to={page === totalPages ? '#' : `/dashboard/purchase-orders?page=${page + 1}&pageSize=${pageSize}&search=${search}`}
                  className={page === totalPages ? 'pointer-events-none opacity-50' : ''}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        )
      }
    </div >
  );
};

export default PurchaseOrderPage;