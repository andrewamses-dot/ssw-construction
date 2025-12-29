import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'he' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'rtl';
}

const translations: Record<Language, Record<string, string>> = {
  he: {
    // Navigation
    'nav.home': 'בית',
    'nav.about': 'אודות',
    'nav.services': 'שירותים',
    'nav.projects': 'פרויקטים',
    'nav.testimonials': 'המלצות',
    'nav.contact': 'צור קשר',
    'nav.quote': 'בקשת הצעת מחיר',

    // Hero
    'hero.title': 'בונים את החלום שלכם',
    'hero.subtitle': 'SSW קבלנות ובנייה - מומחים בגמר ובנייה טורנקי עם יותר מ-10 שנות ניסיון',
    'hero.cta': 'קבלו הצעת מחיר חינם',
    'hero.call': 'התקשרו עכשיו',

    // Trust badges
    'trust.experience': '10+ שנות ניסיון',
    'trust.projects': '500+ פרויקטים',
    'trust.satisfaction': '100% שביעות רצון',
    'trust.quality': 'איכות ללא פשרות',

    // Services
    'services.title': 'השירותים שלנו',
    'services.subtitle': 'מגוון רחב של שירותי בנייה ושיפוצים מקצועיים',
    'services.finishing': 'גמר וטורנקי',
    'services.finishing.desc': 'פרויקטי גמר מלאים מהיסוד ועד המפתח',
    'services.gypsum': 'עבודות גבס',
    'services.gypsum.desc': 'תקרות, קירות ועיצובים מיוחדים בגבס',
    'services.electrical': 'עבודות חשמל',
    'services.electrical.desc': 'התקנות חשמל מקצועיות ובטיחותיות',
    'services.plumbing': 'אינסטלציה',
    'services.plumbing.desc': 'צנרת מים וביוב באיכות גבוהה',
    'services.tiling': 'ריצוף',
    'services.tiling.desc': 'ריצוף וחיפוי קירות בכל הסגנונות',
    'services.painting': 'צביעה',
    'services.painting.desc': 'צביעה מקצועית פנים וחוץ',
    'services.learnMore': 'למידע נוסף',

    // About
    'about.title': 'אודותינו',
    'about.subtitle': 'SSW קבלנות ובנייה - המומחים שלכם לבנייה ושיפוצים',
    'about.story': 'סיפור ההצלחה שלנו',
    'about.story.text': 'SSW קבלנות ובנייה הוקמה בנצרת על ידי סלים, סאמי ווסים - שלושה שותפים עם חזון משותף להעניק ללקוחות שירותי בנייה ושיפוצים ברמה הגבוהה ביותר. עם יותר מ-10 שנות ניסיון בתחום, צברנו מוניטין של אמינות, מקצועיות ואיכות ללא פשרות.',
    'about.values': 'הערכים שלנו',
    'about.value1': 'איכות ללא פשרות',
    'about.value2': 'עמידה בזמנים',
    'about.value3': 'שקיפות מלאה',
    'about.value4': 'שירות אישי',

    // Projects
    'projects.title': 'הפרויקטים שלנו',
    'projects.subtitle': 'צפו במבחר מהעבודות האחרונות שלנו',
    'projects.viewAll': 'צפו בכל הפרויקטים',

    // Testimonials
    'testimonials.title': 'מה הלקוחות אומרים',
    'testimonials.subtitle': 'הצטרפו למאות לקוחות מרוצים',

    // Contact
    'contact.title': 'צור קשר',
    'contact.subtitle': 'נשמח לשמוע מכם ולעזור בפרויקט הבא שלכם',
    'contact.name': 'שם מלא',
    'contact.phone': 'טלפון',
    'contact.email': 'אימייל',
    'contact.message': 'הודעה',
    'contact.send': 'שלח הודעה',
    'contact.address': 'נצרת, ישראל',
    'contact.followUs': 'עקבו אחרינו',

    // Quote
    'quote.title': 'בקשת הצעת מחיר',
    'quote.subtitle': 'מלאו את הטופס ונחזור אליכם תוך 24 שעות',
    'quote.service': 'סוג השירות',
    'quote.description': 'תיאור הפרויקט',
    'quote.upload': 'העלאת תמונות',
    'quote.uploadText': 'גררו קבצים לכאן או לחצו לבחירה',
    'quote.submit': 'שלחו בקשה',
    'quote.success': 'הבקשה נשלחה בהצלחה! נחזור אליכם בהקדם.',

    // Footer
    'footer.rights': 'כל הזכויות שמורות',
    'footer.description': 'חברת בנייה ושיפוצים מובילה בנצרת והסביבה. מתמחים בגמר טורנקי, עבודות גבס, חשמל, אינסטלציה, ריצוף וצביעה.',

    // CTA
    'cta.whatsapp': 'וואטסאפ',
    'cta.call': 'התקשרו',
    'cta.free': 'ייעוץ חינם',

    // Video
    'video.title': 'צפו בעבודות שלנו',
    'video.subtitle': 'איכות, מקצועיות וניסיון של יותר מ-10 שנים',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.services': 'خدماتنا',
    'nav.projects': 'مشاريعنا',
    'nav.testimonials': 'آراء العملاء',
    'nav.contact': 'اتصل بنا',
    'nav.quote': 'طلب عرض سعر',

    // Hero
    'hero.title': 'نبني أحلامكم',
    'hero.subtitle': 'SSW للإنشاءات والمقاولات - خبراء في التشطيبات والمشاريع المتكاملة مع أكثر من 10 سنوات خبرة',
    'hero.cta': 'احصل على عرض سعر مجاني',
    'hero.call': 'اتصل الآن',

    // Trust badges
    'trust.experience': '10+ سنوات خبرة',
    'trust.projects': '500+ مشروع',
    'trust.satisfaction': '100% رضا العملاء',
    'trust.quality': 'جودة بلا تنازل',

    // Services
    'services.title': 'خدماتنا',
    'services.subtitle': 'مجموعة واسعة من خدمات البناء والتشطيبات المهنية',
    'services.finishing': 'تشطيبات متكاملة',
    'services.finishing.desc': 'مشاريع تشطيب كاملة من البداية حتى التسليم',
    'services.gypsum': 'أعمال الجبس',
    'services.gypsum.desc': 'أسقف وجدران وتصاميم خاصة من الجبس',
    'services.electrical': 'أعمال الكهرباء',
    'services.electrical.desc': 'تركيبات كهربائية مهنية وآمنة',
    'services.plumbing': 'السباكة',
    'services.plumbing.desc': 'أنابيب مياه وصرف صحي بجودة عالية',
    'services.tiling': 'البلاط',
    'services.tiling.desc': 'تبليط أرضيات وجدران بجميع الأنماط',
    'services.painting': 'الدهان',
    'services.painting.desc': 'دهان مهني داخلي وخارجي',
    'services.learnMore': 'المزيد',

    // About
    'about.title': 'من نحن',
    'about.subtitle': 'SSW للإنشاءات والمقاولات - خبراؤكم في البناء والتشطيبات',
    'about.story': 'قصة نجاحنا',
    'about.story.text': 'تأسست SSW للإنشاءات والمقاولات في الناصرة على يد سليم وسامي ووسيم - ثلاثة شركاء برؤية مشتركة لتقديم خدمات بناء وتشطيبات بأعلى مستوى للعملاء. مع أكثر من 10 سنوات من الخبرة، بنينا سمعة من الموثوقية والمهنية والجودة بلا تنازل.',
    'about.values': 'قيمنا',
    'about.value1': 'جودة بلا تنازل',
    'about.value2': 'الالتزام بالمواعيد',
    'about.value3': 'شفافية كاملة',
    'about.value4': 'خدمة شخصية',

    // Projects
    'projects.title': 'مشاريعنا',
    'projects.subtitle': 'اطلعوا على مختارات من أعمالنا الأخيرة',
    'projects.viewAll': 'عرض جميع المشاريع',

    // Testimonials
    'testimonials.title': 'ماذا يقول العملاء',
    'testimonials.subtitle': 'انضموا لمئات العملاء الراضين',

    // Contact
    'contact.title': 'اتصل بنا',
    'contact.subtitle': 'يسعدنا سماعكم ومساعدتكم في مشروعكم القادم',
    'contact.name': 'الاسم الكامل',
    'contact.phone': 'الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.message': 'الرسالة',
    'contact.send': 'إرسال رسالة',
    'contact.address': 'الناصرة، إسرائيل',
    'contact.followUs': 'تابعونا',

    // Quote
    'quote.title': 'طلب عرض سعر',
    'quote.subtitle': 'املأوا النموذج وسنعود إليكم خلال 24 ساعة',
    'quote.service': 'نوع الخدمة',
    'quote.description': 'وصف المشروع',
    'quote.upload': 'رفع صور',
    'quote.uploadText': 'اسحبوا الملفات هنا أو اضغطوا للاختيار',
    'quote.submit': 'إرسال الطلب',
    'quote.success': 'تم إرسال الطلب بنجاح! سنتواصل معكم قريباً.',

    // Footer
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.description': 'شركة رائدة في البناء والتشطيبات في الناصرة والمنطقة. متخصصون في التشطيبات المتكاملة، أعمال الجبس، الكهرباء، السباكة، البلاط والدهان.',

    // CTA
    'cta.whatsapp': 'واتساب',
    'cta.call': 'اتصل',
    'cta.free': 'استشارة مجانية',

    // Video
    'video.title': 'شاهدوا أعمالنا',
    'video.subtitle': 'جودة، احترافية وخبرة أكثر من 10 سنوات',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('he');

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/ar')) {
      setLanguage('ar');
    } else {
      setLanguage('he');
    }
    document.documentElement.dir = 'rtl';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir: 'rtl' }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
