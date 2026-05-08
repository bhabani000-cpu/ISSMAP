// src/components/FloatingButton.jsx
import React from 'react';
import { MessageSquare, X } from 'lucide-react';

export default function FloatingButton({ isOpen, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 p-4 rounded-full shadow-2xl z-50 transition-transform hover:scale-110 active:scale-95 ${
        isOpen ? 'bg-slate-700 text-white' : 'bg-brand text-white hover:bg-brand-hover'
      }`}
      aria-label="Toggle AI Chatbot"
    >
      {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
    </button>
  );
}
