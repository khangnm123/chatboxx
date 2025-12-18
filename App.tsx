import React, { useState, useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { MessageBubble } from './components/MessageBubble';
import { Message } from './types';
import { sendMessageToGemini } from './services/geminiService';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Xin chào! Tôi là Trợ lý ảo của Trung tâm Phục vụ hành chính công phường Bình Tân. Tôi có thể giúp gì cho ông/bà trong việc tra cứu và hướng dẫn thủ tục hành chính cấp xã?',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessageText = inputValue.trim();
    setInputValue('');
    
    // Create User Message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: userMessageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Create Placeholder AI Message
      const aiMessageId = (Date.now() + 1).toString();
      const aiMessagePlaceholder: Message = {
        id: aiMessageId,
        role: 'model',
        text: '', // Start empty
        timestamp: new Date(),
      };
      
      setMessages((prev) => [...prev, aiMessagePlaceholder]);

      let fullText = '';
      const stream = sendMessageToGemini(userMessageText);

      for await (const chunk of stream) {
        fullText += chunk;
        setMessages((prev) => 
            prev.map((msg) => 
                msg.id === aiMessageId ? { ...msg, text: fullText } : msg
            )
        );
      }

    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        role: 'model',
        text: 'Xin lỗi, hệ thống đang gặp sự cố kết nối. Vui lòng thử lại sau.',
        timestamp: new Date(),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      // Keep focus for continuous typing
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full font-sans text-gray-800">
      <Header />

      {/* Main Chat Area */}
      <main className="flex-1 overflow-y-auto bg-gray-50 p-4 pb-24 md:px-20 lg:px-40 scroll-smooth">
        <div className="space-y-2">
            {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
            ))}
            
            {/* Loading Indicator */}
            {isLoading && messages[messages.length - 1].role === 'user' && (
               <div className="flex items-center space-x-2 text-gray-500 text-sm ml-12 animate-pulse">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  <span>Đang tra cứu dữ liệu...</span>
               </div>
            )}
            
            <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-20">
        <div className="max-w-4xl mx-auto flex gap-3 items-center relative">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Nhập tên thủ tục hành chính cần hướng dẫn..."
            className="flex-1 bg-gray-100 text-gray-800 rounded-full py-3 px-5 focus:outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition-all shadow-inner border border-gray-200"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputValue.trim()}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 shadow-md ${
                isLoading || !inputValue.trim() 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : 'bg-red-700 hover:bg-red-800 text-white transform hover:scale-105 active:scale-95'
            }`}
            title="Gửi câu hỏi"
          >
            {isLoading ? (
                <i className="fas fa-spinner fa-spin"></i>
            ) : (
                <i className="fas fa-paper-plane"></i>
            )}
          </button>
        </div>
        <div className="text-center mt-2">
             <p className="text-[10px] text-gray-400">
                Hệ thống hỗ trợ tự động. Thông tin mang tính tham khảo dựa trên quy định tại Cổng DVC Quốc gia.
             </p>
        </div>
      </div>
    </div>
  );
}