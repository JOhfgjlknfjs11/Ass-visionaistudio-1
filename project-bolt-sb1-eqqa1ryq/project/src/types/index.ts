export interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: Date;
  language: 'ar' | 'en';
}

export interface UserSession {
  id: string;
  messages: Message[];
  language: 'ar' | 'en';
  createdAt: Date;
}

export interface CompanyInfo {
  name: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  services: {
    ar: string[];
    en: string[];
  };
  contact: {
    ar: string;
    en: string;
  };
  pricing: {
    ar: string;
    en: string;
  };
  founder: {
    ar: string;
    en: string;
  };
  founded: {
    ar: string;
    en: string;
  };
}