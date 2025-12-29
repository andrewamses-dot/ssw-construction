import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import logoFull from '@/assets/logo-full.png';
import serviceFinishing from '@/assets/service-finishing.jpg';
import serviceGypsum from '@/assets/service-gypsum.jpg';
import serviceElectrical from '@/assets/service-electrical.jpg';
import servicePlumbing from '@/assets/service-plumbing.jpg';
import serviceTiling from '@/assets/service-tiling.jpg';
import servicePainting from '@/assets/service-painting.jpg';

const ServicesPage = () => {
  const { language, t } = useLanguage();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const services = [
    {
      key: 'finishing',
      icon: '🏠',
      image: serviceFinishing,
      features: language === 'he' 
        ? ['פרויקטים מהיסוד', 'תכנון מלא', 'ליווי צמוד', 'אחריות מלאה']
        : ['مشاريع من الأساس', 'تخطيط كامل', 'متابعة مستمرة', 'ضمان كامل'],
    },
    {
      key: 'gypsum',
      icon: '🔲',
      image: serviceGypsum,
      features: language === 'he' 
        ? ['תקרות מעוצבות', 'קירות הפרדה', 'עיצובים מיוחדים', 'תאורה נסתרת']
        : ['أسقف مصممة', 'جدران فاصلة', 'تصاميم خاصة', 'إضاءة مخفية'],
    },
    {
      key: 'electrical',
      icon: '⚡',
      image: serviceElectrical,
      features: language === 'he' 
        ? ['חיווט מלא', 'לוחות חשמל', 'תאורה חכמה', 'בדיקות בטיחות']
        : ['تمديدات كاملة', 'لوحات كهربائية', 'إضاءة ذكية', 'فحوصات سلامة'],
    },
    {
      key: 'plumbing',
      icon: '🔧',
      image: servicePlumbing,
      features: language === 'he' 
        ? ['צנרת מים', 'ביוב וניקוז', 'דודי שמש', 'תיקון נזילות']
        : ['أنابيب مياه', 'صرف صحي', 'سخانات شمسية', 'إصلاح تسربات'],
    },
    {
      key: 'tiling',
      icon: '🪨',
      image: serviceTiling,
      features: language === 'he' 
        ? ['ריצוף רצפות', 'חיפוי קירות', 'פסיפס', 'שיש וגרניט']
        : ['تبليط أرضيات', 'كسوة جدران', 'فسيفساء', 'رخام وجرانيت'],
    },
    {
      key: 'painting',
      icon: '🎨',
      image: servicePainting,
      features: language === 'he' 
        ? ['צביעה פנימית', 'צביעה חיצונית', 'טפטים', 'אפקטים מיוחדים']
        : ['دهان داخلي', 'دهان خارجي', 'ورق جدران', 'تأثيرات خاصة'],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-hero section-padding">
        <div className="container-custom mx-auto text-center">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-6">
            {t('services.title')}
          </h1>
          <p className="text-secondary-foreground/80 text-xl max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="space-y-8">
            {services.map((service, index) => (
              <div
                key={service.key}
                className={`grid lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-5xl">{service.icon}</span>
                    <h2 className="font-heading text-4xl md:text-5xl text-foreground">
                      {t(`services.${service.key}`)}
                    </h2>
                  </div>
                  <p className="text-muted-foreground text-lg mb-6">
                    {t(`services.${service.key}.desc`)}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild variant="cta" size="lg">
                    <Link to={getLocalizedPath('/quote')}>
                      {t('nav.quote')}
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-video rounded-xl overflow-hidden shadow-elevated">
                    {service.image ? (
                      <img 
                        src={service.image} 
                        alt={t(`services.${service.key}`)}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-charcoal to-charcoal-light flex items-center justify-center">
                        <span className="text-8xl opacity-50">{service.icon}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-hero">
        <div className="container-custom mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            {/* Logo */}
            <div className="lg:w-1/3">
              <img 
                src={logoFull} 
                alt="SSW עבודות גבס ושיפוצים" 
                className="h-40 md:h-48 lg:h-56 w-auto rounded-xl shadow-elevated mx-auto"
              />
            </div>
            
            {/* Content */}
            <div className="lg:w-2/3 text-center lg:text-start">
              <h2 className="font-heading text-4xl md:text-5xl text-primary-foreground mb-6">
                {language === 'he' ? 'מוכנים להתחיל?' : 'جاهزون للبدء؟'}
              </h2>
              <p className="text-secondary-foreground/80 text-lg mb-8 max-w-2xl">
                {language === 'he' 
                  ? 'צרו איתנו קשר לקבלת הצעת מחיר מותאמת אישית לפרויקט שלכם'
                  : 'تواصلوا معنا للحصول على عرض سعر مخصص لمشروعكم'
                }
              </p>
              <Button asChild variant="hero" size="lg" className="px-8 py-6">
                <Link to={getLocalizedPath('/quote')}>
                  {t('hero.cta')}
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
