import React from 'react';
import { Bot, User, Sparkles, CheckCircle } from 'lucide-react';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div className={`flex gap-8 ${message.isUser ? 'justify-end' : 'justify-start'} ${
      message.isUser ? 'animate-slideInRight' : 'animate-slideInLeft'
    }`}>
      {!message.isUser && (
        <div className="flex-shrink-0 relative group">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl glow-effect hover-lift">
            <img 
              src="/بثصب.png" 
              alt="Vision AI Studio" 
              className="w-10 h-10 rounded-2xl object-cover"
            />
          </div>
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full border-2 border-slate-900 animate-pulse">
            <Sparkles className="w-2 h-2 text-slate-900 absolute top-0.5 left-0.5" />
          </div>
          
          {/* AI Status Indicator */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <div className="glass-morphism-light px-2 py-1 rounded-full">
              <span className="text-xs text-indigo-400 font-mono">AI</span>
            </div>
          </div>
        </div>
      )}
      
      <div className={`max-w-[75%] ${message.isUser ? 'order-first' : ''}`}>
        <div
          className={`px-8 py-6 rounded-3xl shadow-2xl transition-all duration-500 hover-lift ${
            message.isUser
              ? 'elegant-card text-white ml-auto border border-indigo-500/30 bg-gradient-to-r from-indigo-600/80 to-purple-600/80'
              : 'glass-morphism text-slate-100 border border-indigo-500/20 hover-glow'
          }`}
        >
          <p className="text-base leading-relaxed whitespace-pre-wrap font-medium">
            {message.content}
          </p>
        </div>
        
        <div className={`flex items-center gap-2 mt-4 ${message.isUser ? 'justify-end' : 'justify-start'}`}>
          <div className="text-xs text-slate-500 font-mono">
            {message.timestamp.toLocaleTimeString(message.language === 'ar' ? 'ar-EG' : 'en-US', {
              hour: '2-digit',
              minute: '2-digit'
            })}
          </div>
          {message.isUser && (
            <CheckCircle className="w-3 h-3 text-green-400" />
          )}
        </div>
      </div>

      {message.isUser && (
        <div className="flex-shrink-0 relative group">
          <div className="w-14 h-14 elegant-card rounded-3xl flex items-center justify-center shadow-2xl border border-slate-600/50 hover-lift">
            <User className="w-8 h-8 text-indigo-400" />
          </div>
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full border border-slate-900"></div>
          
          {/* User Status */}
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
            <div className="glass-morphism-light px-2 py-1 rounded-full">
              <span className="text-xs text-slate-400 font-mono">You</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};