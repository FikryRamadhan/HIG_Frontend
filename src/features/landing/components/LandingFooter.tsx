// src/features/landing/components/LandingFooter.tsx
import React from 'react';

const LandingFooter: React.FC = () => {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-bold mb-4 text-gold">PT Halim Inti Gahara</h4>
            <p className="text-sm text-gray-400">Integrated solutions in interior, minimalist furniture, and general manufacturing since 2017.</p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold">Subsidiaries</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-gold transition duration-200">XIONCO</a></li>
              <li><a href="#" className="hover:text-gold transition duration-200">Classy Interior</a></li>
              <li><a href="#" className="hover:text-gold transition duration-200">Bicca</a></li>
              <li><a href="#" className="hover:text-gold transition duration-200">BYX</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="tel:+6281234567890" className="hover:text-gold transition duration-200"><i className="fas fa-phone mr-2"></i> +62 812 3456 7890</a></li>
              <li><a href="mailto:info@pthin.com" className="hover:text-gold transition duration-200"><i className="fas fa-envelope mr-2"></i> info@pthin.com</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold">Connect</h4>
            <div className="flex space-x-4 text-2xl">
              <a href="https://wa.me/6281234567890" target="_blank" className="text-gold hover:text-white transition duration-200" rel="noopener noreferrer"><i className="fab fa-whatsapp"></i></a>
              <a href="#" target="_blank" className="text-gold hover:text-white transition duration-200" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
              <a href="mailto:info@pthin.com" className="text-gold hover:text-white transition duration-300" rel="noopener noreferrer"><i className="fas fa-envelope"></i></a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-4 text-center text-xs text-gray-500">
          &copy; 2025 PT Halim Inti Gahara. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
