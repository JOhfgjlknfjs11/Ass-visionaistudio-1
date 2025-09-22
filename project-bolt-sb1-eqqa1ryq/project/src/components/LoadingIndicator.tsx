import React from 'react';
import { Brain, Sparkles, Zap } from 'lucide-react';

interface LoadingIndicatorProps {
  language: 'ar' | 'en';
}

export const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ language }) => {
  const loadingText = {
    ar: 'جاري معالجة طلبك...',
    en: 'Processing your request...'
  };

  return (
    <div className="flex gap-8 mb-10 animate-slideInLeft">
      <div className="flex-shrink-0 relative group">
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl animate-pulse-glow">
          <img 
            src="/بثصب.png" 
            alt="Vision AI Studio" 
            className="w-10 h-10 rounded-2xl object-cover"
          />
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full border-2 border-slate-900 animate-pulse">
          <Brain className="w-2 h-2 text-slate-900 absolute top-0.5 left-0.5" />
        </div>
        
        {/* Processing Indicator */}
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
          <div className="glass-morphism-light px-2 py-1 rounded-full">
            <span className="text-xs text-yellow-400 font-mono animate-pulse">●●●</span>
          </div>
        </div>
      </div>
      
      <div className="elegant-card text-slate-100 px-8 py-6 rounded-3xl border border-indigo-500/20 shadow-2xl hover-glow">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-base font-medium">{loadingText[language]}</span>
          <div className="loading-dots">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
        
        {/* AI Processing Visualization */}
        <div className="flex items-center gap-3 mb-4">
          <Brain className="w-5 h-5 text-indigo-400 animate-pulse" />
          <div className="flex-1 h-1 bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full animate-pulse"></div>
          </div>
          <Zap className="w-4 h-4 text-yellow-400 animate-pulse" />
        </div>
        
        {/* Neural Activity Bars */}
        <div className="flex items-end gap-1 h-8">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 bg-gradient-to-t from-indigo-600/50 to-indigo-400/80 rounded-sm animate-pulse"
              style={{
                height: `${Math.random() * 100 + 20}%`,
                animationDelay: `${i * 50}ms`,
                animationDuration: '2s'
              }}
            />
          ))}
        </div>
        
        {/* Status Text */}
        <div className="flex items-center justify-between mt-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-indigo-400 animate-pulse" />
            <span>{language === 'ar' ? 'تحليل ذكي' : 'AI Analysis'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span>{language === 'ar' ? 'نشط' : 'Active'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};