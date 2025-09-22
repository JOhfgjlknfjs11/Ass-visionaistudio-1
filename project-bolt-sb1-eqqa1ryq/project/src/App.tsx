import React, { useRef, useEffect } from 'react';
import { Header } from './components/Header';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { LoadingIndicator } from './components/LoadingIndicator';
import { WelcomeScreen } from './components/WelcomeScreen';
import { useChat } from './hooks/useChat';

function App() {
  const { 
    session, 
    isLoading, 
    userName,
    awaitingName,
    sendMessage, 
    changeLanguage
  } = useChat();
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [session.messages, isLoading]);

  return (
    <div className={`min-h-screen relative flex flex-col overflow-hidden ${session.language === 'ar' ? 'font-arabic' : ''}`} dir={session.language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Premium background with advanced effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950"></div>
        <div className="absolute inset-0 neural-grid opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-indigo-950/40"></div>
        
        {/* Floating geometric elements */}
        <div className="absolute top-20 left-20 w-3 h-3 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-full animate-float opacity-70"></div>
        <div className="absolute top-40 right-32 w-2 h-2 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-float opacity-50" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-16 w-2.5 h-2.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full animate-float opacity-60" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-20 w-1.5 h-1.5 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full animate-float opacity-40" style={{animationDelay: '3s'}}></div>
        
        {/* Ambient light effects */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>
      
      <Header 
        language={session.language} 
        onLanguageChange={changeLanguage} 
      />
      
      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto scrollbar-elegant relative z-10">
        <div className="max-w-6xl mx-auto p-8">
          {session.messages.length === 1 && awaitingName && (
            <WelcomeScreen language={session.language} />
          )}
          
          {userName && (
            <div className="text-center mb-16 animate-fadeInUp">
              <div className="inline-block elegant-card px-10 py-6 rounded-3xl hover-lift hover-glow">
                <p className="text-indigo-300 font-semibold text-xl">
                  {session.language === 'ar' ? `أهلاً وسهلاً ${userName} 👋` : `Welcome ${userName} 👋`}
                </p>
                <p className="text-slate-400 text-sm mt-2 font-mono">
                  {session.language === 'ar' ? 'مساعدك الذكي جاهز للخدمة' : 'Your AI assistant is ready to help'}
                </p>
              </div>
            </div>
          )}
          
          <div className="space-y-10">
            {session.messages.map((message, index) => (
              <div key={message.id} className="animate-fadeInUp" style={{animationDelay: `${index * 0.1}s`}}>
                <ChatMessage message={message} />
              </div>
            ))}
          </div>
          
          {isLoading && (
            <div className="animate-fadeInUp">
              <LoadingIndicator language={session.language} />
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>
      
      {/* Chat Input */}
      <div className="relative z-20">
        <div className="max-w-6xl mx-auto">
          <ChatInput 
            onSendMessage={sendMessage}
            language={session.language}
            disabled={isLoading}
          />
        </div>
      </div>
    </div>
  );
}

export default App;