import { predefinedResponses } from '../data/companyInfo';

export const processMessage = (message: string, language: 'ar' | 'en'): string | null => {
  const lowerMessage = message.toLowerCase().trim();
  
  // Arabic patterns for company-specific information only
  const arabicPatterns = {
    company: [
      'ايه هي شركة', 'إيه هي شركة', 'ايش هي شركة', 'شو هي شركة', 'وش هي شركة',
      'عن الشركة', 'معلومات عن الشركة', 'اعرفني بالشركة', 'عرفني بالشركة',
      'vision ai', 'vision ai studio', 'فيجن اي اي', 'فيجن ايه اي', 'فيجن استوديو', 'اعرفني عليكم', 'عرفني عليكم',
      'مين انتم', 'انتم مين', 'ايه شغلكم', 'بتشتغلوا ايه'
    ],
    services: [
      'ايه خدماتكم', 'إيه خدماتكم', 'ايش خدماتكم', 'شو خدماتكم', 'وش خدماتكم',
      'خدماتكم ايه', 'خدماتكم إيه', 'خدماتكم ايش', 'خدماتكم شو', 'خدماتكم وش',
      'بتقدموا ايه', 'بتقدموا إيه', 'تقدموا ايش', 'تقدموا شو', 'تقدموا وش',
      'خدمات', 'الخدمات', 'عايز اعرف خدماتكم', 'محتاج خدمة', 'ممكن تساعدوني',
      'بدور على', 'عندكم ايه', 'ايه اللي تقدروا تعملوه'
    ],
    pricing: [
      'ايه الأسعار', 'إيه الأسعار', 'ايش الأسعار', 'شو الأسعار', 'وش الأسعار',
      'أسعار', 'اسعار', 'تكلفة', 'سعر', 'كام', 'بكام', 'تسعيرة',
      'هيكلفني كام', 'السعر كام', 'عايز اعرف السعر', 'كم التكلفة',
      'ميزانية', 'فلوس', 'مصاريف', 'عرض سعر'
    ],
    contact: [
      'ازاي اتواصل معاكم', 'إزاي أتواصل معاكم', 'كيف اتواصل معكم', 'كيف أتواصل معكم',
      'وسائل التواصل', 'طرق التواصل', 'معلومات التواصل', 'بيانات التواصل',
      'ايميل', 'إيميل', 'بريد إلكتروني', 'واتساب', 'واتس اب', 'whatsapp',
      'رقم التليفون', 'رقم الهاتف', 'رقم الموبايل', 'رقم الجوال',
      'عايز اكلمكم', 'محتاج اتكلم معاكم', 'فين مكتبكم', 'عنوانكم ايه', 'مكانكم فين', 'انتم فين'
    ]
  };

  // English patterns for company-specific information only
  const englishPatterns = {
    company: [
      'about the company', 'tell me about vision ai', 'what is vision ai', 'vision ai studio',
      'vision ai company', 'about vision', 'company info', 'company information',
      'who are you', 'what do you do', 'tell me about yourselves'
    ],
    services: [
      'what are your services', 'your services', 'what do you offer',
      'services', 'what services', 'ur services', 'company services',
      'service', 'offerings', 'i need help', 'can you help me',
      'what can you do', 'looking for', 'need a service'
    ],
    pricing: [
      'what are your prices', 'pricing', 'prices', 'cost', 'how much',
      'price list', 'rates', 'fees', 'pricing information',
      'budget', 'quote', 'estimate', 'how much does it cost'
    ],
    contact: [
      'how to contact', 'contact info', 'contact information', 'how to reach',
      'email', 'whatsapp', 'phone number', 'contact details', 'reach you',
      'get in touch', 'communication', 'contact methods',
      'call you', 'talk to you', 'where are you located', 'your location', 'where are you'
    ]
  };

  // Check for company-specific matches only
  const patterns = language === 'ar' ? arabicPatterns : englishPatterns;
  const responses = predefinedResponses[language];

  // Special handling for location/address questions
  const locationPatterns = {
    ar: ['فين مكتبكم', 'عنوانكم ايه', 'مكانكم فين', 'انتم فين', 'عنوان الشركة', 'مكان الشركة'],
    en: ['where are you located', 'your location', 'where are you', 'company location', 'office address']
  };
  
  const currentLocationPatterns = locationPatterns[language];
  for (const pattern of currentLocationPatterns) {
    if (lowerMessage.includes(pattern)) {
      return responses.location;
    }
  }

  // Check only company-specific pattern categories
  for (const [key, patternList] of Object.entries(patterns)) {
    for (const pattern of patternList) {
      if (lowerMessage.includes(pattern)) {
        return responses[key as keyof typeof responses];
      }
    }
  }

  // Return null for all other messages - let AI handle them with Vision AI focus
  return null;
};