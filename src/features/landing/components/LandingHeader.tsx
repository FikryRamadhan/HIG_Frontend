// src/features/landing/components/LandingHeader.tsx
import React from 'react';

const LandingHeader: React.FC = () => {
  return (
    <header className="bg-gray-900 text-white min-h-screen flex items-center justify-center py-32 md:py-48">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 animate__animated animate__fadeInUp">
          Elevating Interior and Manufacturing Excellence
        </h1>
        <p className="text-xl md:text-2xl font-light mb-12 max-w-4xl mx-auto opacity-80 animate__animated animate__fadeInUp">
          PT Halim Inti Gahara (HIG) provides integrated solutions in interior, minimalist furniture, and general manufacturing.
        </p>
        <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6 animate__animated animate__fadeInUp">
          <a href="#products" className="py-3 px-6 btn-primary bg-black text-gold border-black hover:bg-gold hover:text-black shadow-lg transition duration-300">
            Explore Products
          </a>
          <a href="https://wa.me/6281234567890" target="_blank" className="py-3 px-6 btn-secondary text-gold border border-gold hover:bg-yellow-600 hover:text-slate transition duration-300" rel="noopener noreferrer">
            <i className="fab fa-whatsapp mr-2"></i> Contact Us via WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;
