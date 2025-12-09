// src/components/ui/ChatbotWindow.tsx
import React, { useState, useRef, useEffect } from "react";
import { Send, X, Bot } from "lucide-react";
import OpenAI from "openai";

interface ChatbotWindowProps {
  onClose: () => void;
}

interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
}

export const ChatbotWindow: React.FC<ChatbotWindowProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Halo! Saya HIG chatbot, ada yang bisa saya bantu?", sender: "bot" },
  ]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // OpenAI client untuk browser (tidak aman)
  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true, // WAJIB untuk React
  });

  const allowedContext = `
    PT Halim Inti Gahara (HIG) adalah perusahaan induk (holding company) yang didirikan pada tahun 2017.
    Anak perusahaan:
    - XIONCO: furnitur minimalis dan fungsional
    - Classy Interior: arsitektur dan desain interior
    - Berseni
    - BYX
    Lokasi:
    - Jl. Pahlawan No. 45, Kav. 10, Rempoa, Ciputat Timur, Tangerang Selatan, Banten 15412
    - Jl. Ciputat Raya No. 8, Jakarta Selatan, DKI Jakarta 12310
    Bot hanya boleh menjawab pertanyaan terkait informasi HIG, anak perusahaan, produk, layanan, dan lokasi.
    Jika pertanyaan tidak relevan, jawab: "Saya hanya dapat menjawab pertanyaan terkait PT Halim Inti Gahara dan anak perusahaannya."
  `;

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMsg: Message = {
      id: messages.length + 1,
      sender: "user",
      text: inputMessage,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: allowedContext },
          { role: "user", content: inputMessage },
        ],
        temperature: 0.7,
      });

      const botReply = completion.choices[0].message?.content || "Tidak ada jawaban.";

      const botMsg: Message = {
        id: messages.length + 2,
        sender: "bot",
        text: botReply,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("OpenAI Error:", err);
      const botMsg: Message = {
        id: messages.length + 2,
        sender: "bot",
        text: "Terjadi kesalahan, coba lagi nanti.",
      };
      setMessages((prev) => [...prev, botMsg]);
    }

    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !isLoading) handleSendMessage();
  };

  return (
    <div className="bg-white rounded-lg shadow-xl bottom-40 flex flex-col w-80 h-96 border border-gray-200">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-gray-200 bg-gold text-white rounded-t-lg">
        <h3 className="text-lg font-semibold flex items-center">
          <Bot size={20} className="mr-2" /> HIG Chatbot
        </h3>
        <button onClick={onClose} className="text-white">
          <X size={20} />
        </button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[70%] p-2 rounded-lg ${msg.sender === "user" ? "bg-gold text-white" : "bg-gray-200 text-gray-800"}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[70%] p-2 rounded-lg bg-gray-200 text-gray-800 animate-pulse">
              Typing...
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200 flex">
        <input
          type="text"
          className="flex-1 p-2 border border-gray-300 rounded-l-lg focus:outline-none"
          value={inputMessage}
          placeholder="Type your message..."
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={handleSendMessage} className="bg-gold text-white p-2 rounded-r-lg">
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};
