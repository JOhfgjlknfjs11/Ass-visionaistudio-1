import { useState, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Message, UserSession } from '../types';
import { generateResponse } from '../config/gemini';
import { processMessage } from '../utils/messageProcessor';

export const useChat = () => {
  const [session, setSession] = useState<UserSession>({
    id: uuidv4(),
    messages: [],
    language: 'ar',
    createdAt: new Date()
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [userName, setUserName] = useState<string>('');
  const [awaitingName, setAwaitingName] = useState(true);

  const addMessage = useCallback((content: string, isUser: boolean) => {
    const newMessage: Message = {
      id: uuidv4(),
      content,
      isUser,
      timestamp: new Date(),
      language: session.language
    };

    setSession(prev => ({
      ...prev,
      messages: [...prev.messages, newMessage]
    }));

    return newMessage;
  }, [session.language]);

  const sendMessage = useCallback(async (content: string) => {
    if (isLoading) return;

    // Handle name collection flow
    if (awaitingName) {
      const name = content.trim();
      setUserName(name);
      setAwaitingName(false);
      
      // Add user's name message
      addMessage(content, true);
      
      // Add welcome with name and follow-up question
      const welcomeWithName = session.language === 'ar'
        ? `أهلاً وسهلاً ${name}! 😊 تشرفنا بك جداً. أنا هنا لمساعدتك في أي شيء تحتاجه بخصوص خدمات Vision AI Studio. كيف يمكنني أن أكون مفيداً لك اليوم؟`
        : `Hello ${name}! 😊 It's wonderful to meet you. I'm here to help you with anything you need regarding Vision AI Studio services. How can I be helpful to you today?`;
      
      addMessage(welcomeWithName, false);
      return;
    }

    // Add user message
    addMessage(content, true);
    setIsLoading(true);

    try {
      // Process message for predefined responses
      const processedResponse = processMessage(content, session.language);
      
      let aiResponse: string;
      
      if (processedResponse) {
        aiResponse = processedResponse;
      } else {
        // Generate AI response using Gemini
        aiResponse = await generateResponse(content, session.language);
      }

      // Add AI response
      addMessage(aiResponse, false);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = session.language === 'ar' 
        ? 'عذراً، حدث خطأ في النظام. يرجى المحاولة مرة أخرى.'
        : 'Sorry, a system error occurred. Please try again.';
      
      addMessage(errorMessage, false);
    } finally {
      setIsLoading(false);
    }
  }, [session.language, isLoading, addMessage, awaitingName]);

  const changeLanguage = useCallback((newLanguage: 'ar' | 'en') => {
    setSession(prev => ({
      ...prev,
      language: newLanguage
    }));
  }, []);

  // Initialize with welcome message
  useEffect(() => {
    if (session.messages.length === 0) {
      const welcomeMessage = session.language === 'ar'
        ? 'أهلاً وسهلاً! 🌟 أنا مساعد خدمة العملاء في Vision AI Studio، وأنا هنا لمساعدتك في كل ما تحتاجه. ما اسمك الكريم؟'
        : 'Hello and welcome! 🌟 I\'m the customer service assistant at Vision AI Studio, and I\'m here to help you with everything you need. What\'s your name?';
      
      addMessage(welcomeMessage, false);
    }
  }, [addMessage, session.language, session.messages.length]);

  return {
    session,
    isLoading,
    userName,
    awaitingName,
    sendMessage,
    changeLanguage
  };
};