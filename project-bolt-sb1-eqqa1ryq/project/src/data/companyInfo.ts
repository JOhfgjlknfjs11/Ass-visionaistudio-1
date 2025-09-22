import { CompanyInfo } from '../types';

export const companyInfo: CompanyInfo = {
  name: {
    ar: 'Vision AI Studio',
    en: 'Vision AI Studio'
  },
  description: {
    ar: 'Vision AI Studio تُعتبر أول شركة مصرية من نوعها. هي شركة تقنية تعمل في مجال الذكاء الاصطناعي وإنتاج الوسائط بالذكاء الاصطناعي. كما تقوم ببرمجة وتطوير المواقع الإلكترونية باستخدام الذكاء الاصطناعي وإنشاء وبرمجة وتطوير المساعدين الافتراضيين للأفراد والشركات. تم إنشاؤها من قبل جوزيف إبراهيم. تأسست الشركة عبر الإنترنت في يناير 2025، وبدأت في تطوير موقعها الإلكتروني ومساعدها الافتراضي في مايو 2025.',
    en: 'Vision AI Studio is considered the first Egyptian company of its kind. It is a technology company working in the field of artificial intelligence and AI media production. It also programs and develops websites using artificial intelligence and creates, programs, and develops virtual assistants for individuals and companies. It was created by Joseph Ibrahim. The company was founded online in January 2025, and began developing its website and virtual assistant in May 2025.'
  },
  services: {
    ar: [
      'إنتاج الوسائط بالذكاء الاصطناعي: مثل إنتاج صور ومقاطع فيديو وموسيقى وأغاني مخصصة ومهنية بالكامل.',
      'إنتاج وتطوير البرمجيات: مثل إنشاء موقع إلكتروني بالذكاء الاصطناعي، أو إنشاء وتطوير مساعد ذكي يعمل كمقدم خدمة عملاء للأفراد أو الشركات.'
    ],
    en: [
      'AI media production: such as producing fully customized and professional images, videos, music, and songs.',
      'Software production and development: such as creating an AI website, or creating and developing a smart assistant that serves as a customer service provider for individuals or companies.'
    ]
  },
  contact: {
    ar: 'Email: visionai.eg@gmail.com\nWhatsApp: +20 155 253 7557',
    en: 'Email: visionai.eg@gmail.com\nWhatsApp: +20 155 253 7557'
  },
  founder: {
    ar: 'جوزيف إبراهيم',
    en: 'Joseph Ibrahim'
  },
  founded: {
    ar: 'تأسست عبر الإنترنت في يناير 2025',
    en: 'Founded online in January 2025'
  }
};

export const welcomeMessages = {
  ar: 'مرحباً، أنا المساعد الذكي لـ Vision AI Studio. كيف يمكنني مساعدتك اليوم؟',
  en: 'Hello, I\'m Vision AI Studio\'s smart assistant. How can I help you today?'
};

export const predefinedResponses = {
  ar: {
    company: `أهلاً وسهلاً! يسعدني أن أعرفك بشركة Vision AI Studio 🌟\n\n${companyInfo.description.ar}\n\nنحن فخورون جداً بكوننا رواد في هذا المجال في مصر، ونسعى دائماً لتقديم أفضل الحلول التقنية لعملائنا الكرام.\n\nهل تود معرفة المزيد عن خدماتنا المتميزة؟`,
    services: `ممتاز! دعني أوضح لك خدماتنا المتميزة في Vision AI Studio 🚀\n\nنحن نقدم خدمتين رئيسيتين:\n\n🎨 **إنتاج الوسائط بالذكاء الاصطناعي:**\n${companyInfo.services.ar[0]}\n\n💻 **إنتاج وتطوير البرمجيات:**\n${companyInfo.services.ar[1]}\n\nكل خدمة من هذه الخدمات مصممة خصيصاً لتلبي احتياجاتك وتحقق أهدافك بأعلى جودة ممكنة.\n\nأي من هذه الخدمات تهمك أكثر؟ سأكون سعيداً لأشرح لك التفاصيل! 😊`,
    pricing: `أفهم تماماً رغبتك في معرفة الأسعار 💰\n\nنحن في Vision AI Studio نؤمن بأن كل عميل له احتياجات خاصة، لذلك نقدم عروض أسعار مخصصة تماماً حسب:\n• نوع الخدمة المطلوبة\n• حجم المشروع\n• المتطلبات الخاصة\n• الجودة المطلوبة\n\nللحصول على عرض سعر دقيق ومفصل، أنصحك بالتواصل معنا مباشرة:\n\n📧 **Email:** visionai.eg@gmail.com\n📱 **WhatsApp:** +20 155 253 7557\n\nفريقنا سيكون سعيداً جداً لمناقشة مشروعك وتقديم أفضل عرض يناسب ميزانيتك! 🤝`,
    contact: `بالطبع! إليك طرق التواصل معنا 📞\n\n📧 **البريد الإلكتروني:** visionai.eg@gmail.com\n📱 **واتساب:** +20 155 253 7557\n\nفريق خدمة العملاء متاح لمساعدتك في أي وقت، ونحن نرد عادة خلال ساعات قليلة.\n\nلا تتردد في التواصل معنا، سنكون سعداء جداً بخدمتك! 😊`,
    location: `إحنا شركة مصرية متاحة أون لاين يافندم. 🇪🇬\n\nنحن نعمل بشكل كامل عبر الإنترنت لنقدم خدماتنا لجميع العملاء في مصر والوطن العربي بأعلى جودة وأفضل الأسعار.\n\nيمكنك التواصل معنا في أي وقت عبر:\n📧 **Email:** visionai.eg@gmail.com\n📱 **WhatsApp:** +20 155 253 7557`
  },
  en: {
    company: `Hello and welcome! I'm delighted to introduce you to Vision AI Studio 🌟\n\n${companyInfo.description.en}\n\nWe're incredibly proud to be pioneers in this field in Egypt, and we always strive to provide the best technical solutions for our valued clients.\n\nWould you like to know more about our outstanding services?`,
    services: `Excellent! Let me explain our outstanding services at Vision AI Studio 🚀\n\nWe offer two main services:\n\n🎨 **AI Media Production:**\n${companyInfo.services.en[0]}\n\n💻 **Software Production and Development:**\n${companyInfo.services.en[1]}\n\nEach of these services is specifically designed to meet your needs and achieve your goals with the highest possible quality.\n\nWhich of these services interests you most? I'd be happy to explain the details! 😊`,
    pricing: `I completely understand your desire to know about pricing 💰\n\nAt Vision AI Studio, we believe that every client has special needs, so we provide completely customized price quotes based on:\n• Type of service required\n• Project size\n• Special requirements\n• Required quality\n\nFor an accurate and detailed price quote, I recommend contacting us directly:\n\n📧 **Email:** visionai.eg@gmail.com\n📱 **WhatsApp:** +20 155 253 7557\n\nOur team will be very happy to discuss your project and provide the best offer that suits your budget! 🤝`,
    contact: `Of course! Here are the ways to contact us 📞\n\n📧 **Email:** visionai.eg@gmail.com\n📱 **WhatsApp:** +20 155 253 7557\n\nOur customer service team is available to help you anytime, and we usually respond within a few hours.\n\nDon't hesitate to contact us, we'll be very happy to serve you! 😊`,
    location: `We are an Egyptian company available online. 🇪🇬\n\nWe work completely online to provide our services to all clients in Egypt and the Arab world with the highest quality and best prices.\n\nYou can contact us anytime via:\n📧 **Email:** visionai.eg@gmail.com\n📱 **WhatsApp:** +20 155 253 7557`
  }
};