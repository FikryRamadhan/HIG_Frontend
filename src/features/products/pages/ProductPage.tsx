// src/features/products/pages/ProductPage.tsx
import React, { useEffect, useState, useCallback, useMemo } from 'react';
import { useProductStore } from '../store/products';
import { type Product } from '../types';
import ProductTable from '../components/ProductTable'; // Import the new ProductTable component

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, Search } from 'lucide-react';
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
import { cn } from '@/lib/utils';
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


const ProductPage: React.FC = () => {
  const {
    products,
    loading,
    error,
    page,
    pageSize,
    search,
    totalData,
    fetchProducts,
    setPage,
    setSearch,
    addProduct,
    editProduct,
    removeProduct,
  } = useProductStore();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productPrice, setProductPrice] = useState<number>(0);
  const [productStock, setProductStock] = useState<number>(0); // Added state for stock
  const [productImage, setProductImage] = useState<File | null>(null);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [apiError, setApiError] = useState<string | null>(null); // For errors from add/edit/delete



  useEffect(() => {
    fetchProducts();
  }, [page, pageSize, search, fetchProducts]);

  const validateForm = (): boolean => {
    const errors: { [key: string]: string } = {};
    if (!productName.trim()) errors.productName = 'Product Name is required.';
    if (productPrice <= 0) errors.productPrice = 'Price must be greater than 0.';
    if (productStock < 0) errors.productStock = 'Stock cannot be negative.'; // Added stock validation
    if (!productDescription.trim()) errors.productDescription = 'Description is required.';
    if (!currentProduct && !productImage) errors.productImage = 'Image is required for new products.';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const resetForm = useCallback(() => {
    setCurrentProduct(null);
    setProductName('');
    setProductDescription('');
    setProductPrice(0);
    setProductStock(0); // Reset stock
    setProductImage(null);
    setFormErrors({});
    setApiError(null);
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null); // Clear previous API errors

    if (!validateForm()) {
      return;
    }

    const formData = new FormData();
    formData.append('name', productName);
    formData.append('description', productDescription);
    formData.append('price', productPrice.toString());
    if (productImage) {
      formData.append('image', productImage);
    }

    let success = false;
    try {
      if (currentProduct) {
        success = await editProduct(currentProduct.id, formData);
      } else {
        success = await addProduct(formData);
      }
    } catch (err: any) {
      setApiError(err.message || 'An unexpected error occurred.');
    }

    if (success) {
      setIsFormOpen(false);
      resetForm();
    }
  };

  const handleDeleteProduct = useCallback(async (id: string) => {
    setApiError(null); // Clear previous API errors
    try {
      await removeProduct(id);
    } catch (err: any) {
      setApiError(err.message || 'Failed to delete product.');
    }
  }, [removeProduct]);

  const openEditDialog = useCallback((product: Product) => {
    setCurrentProduct(product);
    setProductName(product.name);
    setProductDescription(product.description);
    setProductPrice(product.price);
    setProductStock(product.stock); // Set stock for editing
    setProductImage(null); // Clear image for edit, user must re-upload if needed
    setFormErrors({});
    setApiError(null);
    setIsFormOpen(true);
  }, []);

  const totalPages = useMemo(() => Math.ceil(totalData / pageSize), [totalData, pageSize]);

  const renderPaginationItems = useMemo(() => {
    const items = [];
    const maxPagesToShow = 5;

    // Helper to add page item
    const addPageItem = (pageNumber: number) => (
      <PaginationItem key={pageNumber}>
        <PaginationLink
          isActive={pageNumber === page}
          onClick={() => setPage(pageNumber)}
          to={`/dashboard/products?page=${pageNumber}&pageSize=${pageSize}&search=${search}`}
        >
          {pageNumber}
        </PaginationLink>
      </PaginationItem>
    );

    // Always show first page
    items.push(addPageItem(1));

    if (totalPages <= maxPagesToShow) {
      for (let i = 2; i <= totalPages; i++) {
        items.push(addPageItem(i));
      }
    } else {
      // Logic for showing ellipsis and a limited range of pages
      const startRange = Math.max(2, page - Math.floor(maxPagesToShow / 2) + 1);
      const endRange = Math.min(totalPages - 1, page + Math.floor(maxPagesToShow / 2) -1);

      if (startRange > 2) {
        items.push(<PaginationEllipsis key="start-ellipsis" />);
      }

      for (let i = startRange; i <= endRange; i++) {
        items.push(addPageItem(i));
      }

      if (endRange < totalPages - 1) {
        items.push(<PaginationEllipsis key="end-ellipsis" />);
      }

      // Always show last page if not already covered
      if (totalPages > 1 && totalPages !== 1) { // Avoid duplicate last page if only one page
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
        <h1 className="font-semibold text-lg md:text-2xl">Products</h1>
        <Dialog open={isFormOpen} onOpenChange={(open) => {
          setIsFormOpen(open);
          if (!open) resetForm(); // Reset form when dialog closes
        }}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} size="sm" className="h-8 gap-1">
              <PlusCircle className="h-3.5 w-3.5" />
              <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                Add Product
              </span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{currentProduct ? 'Edit Product' : 'Add Product'}</DialogTitle>
              <DialogDescription>
                {currentProduct
                  ? 'Edit the product details here.'
                  : 'Fill in the details to add a new product.'}
              </DialogDescription>
            </DialogHeader>
            {apiError && (
              <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{apiError}</AlertDescription>
              </Alert>
            )}
            <form onSubmit={handleFormSubmit}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className={cn('col-span-3', { 'border-red-500': formErrors.productName })}
                  />
                  {formErrors.productName && <p className="col-span-4 text-sm text-red-500 text-right">{formErrors.productName}</p>}
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="description" className="text-right">
                    Description
                  </Label>
                  <Input
                    id="description"
                    value={productDescription}
                    onChange={(e) => setProductDescription(e.target.value)}
                    className={cn('col-span-3', { 'border-red-500': formErrors.productDescription })}
                  />
                  {formErrors.productDescription && <p className="col-span-4 text-sm text-red-500 text-right">{formErrors.productDescription}</p>}
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="price" className="text-right">
                    Price
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    value={productPrice}
                    onChange={(e) => setProductPrice(parseFloat(e.target.value))}
                    className={cn('col-span-3', { 'border-red-500': formErrors.productPrice })}
                  />
                  {formErrors.productPrice && <p className="col-span-4 text-sm text-red-500 text-right">{formErrors.productPrice}</p>}
                </div>
                {/* New input for stock */}
                
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="image" className="text-right">
                    Image
                  </Label>
                  <Input
                    id="image"
                    type="file"
                    onChange={(e) => setProductImage(e.target.files ? e.target.files[0] : null)}
                    className={cn('col-span-3', { 'border-red-500': formErrors.productImage })}
                  />
                  {formErrors.productImage && <p className="col-span-4 text-sm text-red-500 text-right">{formErrors.productImage}</p>}
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : 'Save Product'}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product List</CardTitle>
          <div className="relative ml-auto flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          <ProductTable
            products={products}
            loading={loading}
            error={error}
            openEditDialog={openEditDialog}
            onDeleteProduct={handleDeleteProduct}
          />
        </CardContent>
      </Card>

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={page === 1 ? undefined : () => setPage(page - 1)}
                to={page === 1 ? '#' : `/dashboard/products?page=${page - 1}&pageSize=${pageSize}&search=${search}`}
                className={page === 1 ? 'pointer-events-none opacity-50' : ''}
              />
            </PaginationItem>
            {renderPaginationItems}
            <PaginationItem>
              <PaginationNext
                onClick={page === totalPages ? undefined : () => setPage(page + 1)}
                to={page === totalPages ? '#' : `/dashboard/products?page=${page + 1}&pageSize=${pageSize}&search=${search}`}
                className={page === totalPages ? 'pointer-events-none opacity-50' : ''}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
};

export default ProductPage;
