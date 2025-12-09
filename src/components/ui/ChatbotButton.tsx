// src/components/ui/ChatbotButton.tsx
import React, { useState } from 'react';
import { Bot } from 'lucide-react'; // Assuming lucide-react is installed for icons
import { ChatbotWindow } from './ChatbotWindow'; // We will create this next

const ChatbotButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-40 right-6 z-50"> {/* Position above WhatsAppButton */}
      {isOpen && (
        <div className="mb-4"> {/* Margin between chatbot window and button */}
          <ChatbotWindow onClose={() => setIsOpen(false)} />
        </div>
      )}
      <button
        onClick={toggleChatbot}
        className="fixed bottom-25 right-6 w-14 h-14 bg-gold text-black rounded-full flex items-center justify-center text-3xl shadow-xl transition duration-300 hover:scale-110 z-50"
        aria-label="Open Chatbot"
      >
        <Bot size={24} />
      </button>
    </div>
  );
};

export default ChatbotButton;
