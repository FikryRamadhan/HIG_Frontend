// src/components/ui/ProductCard.tsx
import React from 'react';

interface ProductCardProps {
  imageUrl?: string; // Make imageUrl optional
  name: string;
  description: string;
  whatsappLink: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ imageUrl, name, description, whatsappLink }) => {
  const finalImageUrl = imageUrl || "https://via.placeholder.com/256x256?text=Product+Image"; // Default placeholder

  return (
    <div className="product-card bg-white p-4 rounded-lg shadow-md transition duration-300 transform">
      <div className="w-full h-64 bg-gray-200 mb-4 flex items-center justify-center text-gray-500 overflow-hidden">
        <img src={finalImageUrl} alt={name} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{name}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <a href={whatsappLink} target="_blank" className="w-full inline-block text-center py-2 rounded-md bg-gold text-black font-semibold hover:bg-gray-900 hover:text-gold transition duration-300" rel="noopener noreferrer">
        <i className="fab fa-whatsapp mr-1"></i> Order via WhatsApp
      </a>
    </div>
  );
};