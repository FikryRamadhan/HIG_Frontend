// src/features/landing/components/ProductsSection.tsx
import React, { useState, useEffect } from 'react';
import {ProductCard} from '../../../components/ui/ProductCard';

interface Product {
  _id: string; // Assuming an ID from the backend
  name: string;
  description: string;
  image?: string;
  whatsappLink: string;
}

const ProductsSection: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(1);
  const [pageSize] = useState<number>(8); // Display 8 products per page
  const [search, setSearch] = useState<string>('');
  const [totalData, setTotalData] = useState<number>(0);

  const API_BASE_URL = 'http://localhost:3500/api/products/public';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const queryParams = new URLSearchParams({
          page: page.toString(),
          pageSize: pageSize.toString(),
          search: search,
        });
        const response = await fetch(`${API_BASE_URL}?${queryParams.toString()}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        // Assuming the backend returns an object like { products: [], totalData: 0 }
        setProducts(data.data.products);
        setTotalData(data.totalData);
      } catch (e: unknown) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, pageSize, search]); // Re-fetch when page, pageSize, or search changes

  if (loading) {
    return (
      <section id="products" className="py-20 md:py-32 bg-gray-50 text-center">
        <p className="text-gray-700">Loading products...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section id="products" className="py-20 md:py-32 bg-gray-50 text-center">
        <p className="text-red-500">Error: {error}</p>
      </section>
    );
  }

  return (
    <section id="products" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-gray-900">Featured Products</h2>
        {/* Basic Search Input - can be made more sophisticated later */}
        <div className="mb-8 flex justify-center">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1); // Reset to first page on new search
            }}
            className="p-2 border border-gray-300 rounded-md w-full max-w-md"
          />
        </div>

        {products.length === 0 ? (
          <p className="text-center text-gray-700">No products found.</p>
        ) : (
          <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                imageUrl={product.image} // Use the imageUrl from fetched data
                name={product.name}
                description={product.description}
                whatsappLink={product.whatsappLink || `https://wa.me/6281234567890?text=Halo%20PT%20HIG,%20saya%20ingin%20menanyakan%20produk%20[${product.name}]`}
              />
            ))}
          </div>
        )}

        {/* Basic Pagination */}
        {totalData > pageSize && (
          <div className="flex justify-center mt-12 space-x-4">
            <button
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page === 1}
              className="py-2 px-4 bg-gold text-black rounded-md disabled:opacity-50"
            >
              Previous
            </button>
            <span className="py-2 px-4 text-gray-700">Page {page} of {Math.ceil(totalData / pageSize)}</span>
            <button
              onClick={() => setPage((prev) => (prev * pageSize < totalData ? prev + 1 : prev))}
              disabled={page * pageSize >= totalData}
              className="py-2 px-4 bg-gold text-black rounded-md disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;