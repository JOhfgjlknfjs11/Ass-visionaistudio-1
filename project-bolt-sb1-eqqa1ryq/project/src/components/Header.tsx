import React from 'react';
import { Brain, Cpu, Sparkles } from 'lucide-react';

interface HeaderProps {
  language: 'ar' | 'en';
  onLanguageChange: (lang: 'ar' | 'en') => void;
}

export const Header: React.FC<HeaderProps> = ({ language }) => {
  const titles = {
    ar: 'Vision AI Studio - مساعد خدمة العملاء الذكي',
    en: 'Vision AI Studio - Smart Customer Service Assistant'
  };

  return (
    <header className="relative z-30 glass-morphism border-b border-indigo-500/20">
      <div className="flex items-center justify-between max-w-6xl mx-auto px-8 py-8">
        <div className="flex items-center gap-6">
          <div className="relative group">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl glow-effect animate-pulse-glow hover-lift">
              <img 
                src="/بثصب.png" 
                alt="Vision AI Studio Logo" 
                className="w-12 h-12 rounded-2xl object-cover"
              />
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full border-2 border-slate-900 animate-pulse">
              <Sparkles className="w-2 h-2 text-slate-900 absolute top-0.5 left-0.5" />
            </div>
          </div>
          <div className="animate-fadeInUp">
            <h1 className="text-2xl lg:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 text-glow">
              {titles[language]}
            </h1>
            <div className="flex items-center gap-3 mt-2">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-indigo-400 animate-pulse" />
                <span className="text-slate-400 text-sm font-mono">
                  {language === 'ar' ? 'مدعوم بالذكاء الاصطناعي المتقدم' : 'Powered by Advanced AI'}
                </span>
              </div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Status Indicator */}
        <div className="flex items-center gap-4">
          <div className="elegant-card px-4 py-2 rounded-2xl">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-slate-300 text-sm font-mono">
                {language === 'ar' ? 'متصل' : 'Online'}
              </span>
            </div>
          </div>
          
          <div className="w-12 h-12 glass-morphism-light rounded-2xl flex items-center justify-center border border-white/10 hover-lift">
            <Cpu className="w-6 h-6 text-indigo-400 animate-pulse" />
          </div>
        </div>
      </div>
    </header>
  );
};