// src/components/ui/WhatsAppButton.tsx
import React from 'react';

const WhatsAppButton: React.FC = () => {
  return (
    <a href="https://wa.me/6281234567890" target="_blank" className="fixed bottom-6 right-6 w-14 h-14 bg-gold text-black rounded-full flex items-center justify-center text-3xl shadow-xl transition duration-300 hover:scale-110 z-50" rel="noopener noreferrer">
      <i className="fab fa-whatsapp"></i>
    </a>
  );
};

export default WhatsAppButton;
