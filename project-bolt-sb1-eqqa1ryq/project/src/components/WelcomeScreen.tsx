import React from 'react';
import { Sparkles, Zap, MessageCircle, Shield } from 'lucide-react';

interface WelcomeScreenProps {
  language: 'ar' | 'en';
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ language }) => {
  const content = {
    ar: {
      title: 'مرحباً بك في Vision AI Studio',
      subtitle: 'مساعدك الذكي المتخصص في الذكاء الاصطناعي',
      features: [
        { icon: Sparkles, title: 'ذكاء متقدم', desc: 'تقنيات الذكاء الاصطناعي الحديثة' },
        { icon: Zap, title: 'استجابة سريعة', desc: 'إجابات فورية ودقيقة' },
        { icon: MessageCircle, title: 'محادثة طبيعية', desc: 'تفاعل بشري وودود' },
        { icon: Shield, title: 'آمن وموثوق', desc: 'حماية كاملة لبياناتك' }
      ]
    },
    en: {
      title: 'Welcome to Vision AI Studio',
      subtitle: 'Your specialized AI assistant for artificial intelligence',
      features: [
        { icon: Sparkles, title: 'Advanced Intelligence', desc: 'Modern AI technologies' },
        { icon: Zap, title: 'Fast Response', desc: 'Instant and accurate answers' },
        { icon: MessageCircle, title: 'Natural Conversation', desc: 'Human-like and friendly interaction' },
        { icon: Shield, title: 'Safe & Reliable', desc: 'Complete protection for your data' }
      ]
    }
  };

  const currentContent = content[language];

  return (
    <div className="text-center mb-16 animate-fadeInUp">
      <div className="elegant-card p-12 rounded-3xl max-w-4xl mx-auto hover-lift">
        {/* Logo and Title */}
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl glow-effect animate-pulse-glow">
            <img 
              src="/بثصب.png" 
              alt="Vision AI Studio Logo" 
              className="w-16 h-16 rounded-2xl object-cover"
            />
          </div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 text-glow mb-4">
            {currentContent.title}
          </h1>
          <p className="text-slate-300 text-lg font-medium">
            {currentContent.subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {currentContent.features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-morphism-light p-6 rounded-2xl hover-lift tech-border"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <feature.icon className="w-8 h-8 text-indigo-400 mx-auto mb-3" />
              <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="glass-morphism-light p-6 rounded-2xl">
          <p className="text-slate-300 text-lg mb-4">
            {language === 'ar' 
              ? 'ابدأ محادثتك الآن واكتشف قوة الذكاء الاصطناعي' 
              : 'Start your conversation now and discover the power of AI'
            }
          </p>
          <div className="flex items-center justify-center gap-2 text-indigo-400">
            <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-mono">
              {language === 'ar' ? 'جاهز للخدمة' : 'Ready to serve'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};