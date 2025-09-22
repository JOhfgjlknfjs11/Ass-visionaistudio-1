import React, { useState, useRef, useEffect } from 'react';
import { Send, Zap } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  language: 'ar' | 'en';
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ 
  onSendMessage, 
  language, 
  disabled = false 
}) => {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const placeholderText = {
    ar: 'اكتب رسالتك هنا... اسأل عن خدمات Vision AI',
    en: 'Type your message here... Ask about Vision AI services'
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <div className="border-t border-indigo-500/20 glass-morphism">
      <form onSubmit={handleSubmit} className="p-8">
        <div className="flex items-end gap-6">
          {/* Input Container */}
          <div className="flex-1 relative group">
            <div className={`elegant-card rounded-3xl transition-all duration-300 ${
              isFocused ? 'glow-effect' : ''
            }`}>
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={placeholderText[language]}
                disabled={disabled}
                className={`w-full px-8 py-6 bg-transparent border-none text-slate-100 placeholder-slate-400 resize-none min-h-[70px] max-h-48 focus:outline-none transition-all duration-300 ${
                  language === 'ar' ? 'text-right' : 'text-left'
                } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                rows={1}
                style={{ direction: language === 'ar' ? 'rtl' : 'ltr' }}
              />
              
              {/* Input Decorations */}
              <div className="absolute top-6 right-6 flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-indigo-400 animate-pulse" />
                  <span className="text-xs text-slate-500 font-mono">AI</span>
                </div>
              </div>
            </div>
            
            {/* Character Counter */}
            {message.length > 0 && (
              <div className="absolute -bottom-6 right-0 text-xs text-slate-500 font-mono">
                {message.length} chars
              </div>
            )}
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Send Button */}
            <button
              type="submit"
              disabled={!message.trim() || disabled}
              className="relative p-4 btn-premium rounded-2xl transition-all duration-300 group shadow-2xl hover-lift disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none"
            >
              <Send className={`w-6 h-6 transition-all duration-300 ${
                message.trim() && !disabled 
                  ? 'text-white group-hover:scale-110' 
                  : 'text-slate-500'
              } ${language === 'ar' ? 'scale-x-[-1]' : ''}`} />
              
              {/* Send button glow effect */}
              {message.trim() && !disabled && (
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              )}
            </button>
          </div>
        </div>
        
        {/* Status Bar */}
        <div className="flex items-center justify-between mt-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span>{language === 'ar' ? 'متصل وجاهز' : 'Connected & Ready'}</span>
            </div>
            
            <div className="flex items-center gap-2 text-xs text-slate-500 font-mono">
              <Zap className="w-3 h-3 text-indigo-400" />
              <span>{language === 'ar' ? 'استجابة فورية' : 'Instant Response'}</span>
            </div>
          </div>
          
          <div className="text-xs text-slate-500 font-mono">
            {language === 'ar' ? 'اضغط Enter للإرسال' : 'Press Enter to send'}
          </div>
        </div>
      </form>
    </div>
  );
};