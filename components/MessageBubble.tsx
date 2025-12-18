import React from 'react';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isError = message.isError;

  return (
    <div className={`flex w-full ${isUser ? 'justify-end' : 'justify-start'} mb-6 group`}>
      <div className={`flex max-w-[85%] md:max-w-[75%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Avatar */}
        <div className="flex-shrink-0 mt-1">
          {isUser ? (
            <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
              <i className="fas fa-user text-gray-600"></i>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-red-800 border-2 border-yellow-500 flex items-center justify-center shadow-sm text-yellow-400">
                 <i className="fas fa-landmark text-sm"></i>
            </div>
          )}
        </div>

        {/* Message Content */}
        <div
          className={`relative px-5 py-3 rounded-2xl shadow-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-blue-600 text-white rounded-tr-none'
              : isError
              ? 'bg-red-100 text-red-800 border border-red-200 rounded-tl-none'
              : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
          }`}
        >
            {isUser ? (
                <p>{message.text}</p>
            ) : (
                <div className="prose prose-sm max-w-none">
                    {/* Simple rendering for bolding text if model outputs markdown-like bold */}
                    {message.text.split('**').map((part, index) => 
                        index % 2 === 1 ? <strong key={index}>{part}</strong> : part
                    )}
                </div>
            )}
            <div className={`text-[10px] mt-1 opacity-70 ${isUser ? 'text-blue-100' : 'text-gray-400'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
        </div>
      </div>
    </div>
  );
};