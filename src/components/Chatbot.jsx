// src/components/Chatbot.jsx
import React, { useState, useRef, useEffect } from 'react';
import { Send, Trash2, Loader2, Bot, User } from 'lucide-react';
import { queryAI } from '../api/aiApi';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { buildPromptContext } from '../utils/chatbotContext';
import toast from 'react-hot-toast';

export default function Chatbot({ isOpen, dashboardData }) {
  const [messages, setMessages] = useLocalStorage('chat_history', [
    { role: 'ai', content: 'Hello! I am your dashboard assistant. I can only answer questions based on the current ISS and News data shown on this dashboard. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    const newMessages = [...messages, { role: 'user', content: userMessage }].slice(-30);
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const prompt = buildPromptContext(dashboardData, userMessage);
      const response = await queryAI(prompt);
      
      setMessages(prev => [...prev, { role: 'ai', content: response }].slice(-30));
    } catch (error) {
      toast.error('AI Query failed: ' + error.message);
      setMessages(prev => [...prev, { role: 'ai', content: 'Sorry, I encountered an error while processing your request.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'ai', content: 'Chat history cleared. How can I help you?' }]);
    toast.success('Chat cleared');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-24 right-6 w-[90vw] max-w-[400px] h-[500px] max-h-[70vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl rounded-2xl flex flex-col z-40 overflow-hidden transform transition-all duration-300 origin-bottom-right">
      {/* Header */}
      <div className="px-4 py-3 bg-brand text-white flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <Bot size={20} />
          <h3 className="font-bold">Dashboard AI Assistant</h3>
        </div>
        <button 
          onClick={clearChat}
          className="p-1.5 hover:bg-white/20 rounded-md transition-colors"
          title="Clear Chat"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 custom-scrollbar bg-slate-50 dark:bg-slate-900/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-2 flex items-start gap-2 ${
              msg.role === 'user' 
                ? 'bg-brand text-white rounded-tr-sm' 
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-tl-sm shadow-sm'
            }`}>
              {msg.role === 'ai' && <Bot size={16} className="mt-1 flex-shrink-0 text-brand" />}
              <span className="text-sm leading-relaxed whitespace-pre-wrap break-words">{msg.content}</span>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex w-full justify-start">
            <div className="max-w-[85%] rounded-2xl px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-tl-sm shadow-sm flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-brand" />
              <span className="text-sm text-slate-500">Analyzing dashboard data...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700 shrink-0">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about ISS or News..."
            className="w-full pl-4 pr-12 py-3 bg-slate-100 dark:bg-slate-800 border border-transparent dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand focus:bg-white dark:focus:bg-slate-900 text-sm dark:text-white transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-brand hover:bg-brand/10 disabled:opacity-50 disabled:hover:bg-transparent rounded-lg transition-colors"
          >
            <Send size={18} className={input.trim() && !isLoading ? "translate-x-0.5" : ""} />
          </button>
        </div>
      </form>
    </div>
  );
}
