import { Link } from 'react-router-dom';
import { CheckCircle, Users, Target, Shield, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import logoFull from '@/assets/logo-full.png';

const AboutPage = () => {
  const { language, t } = useLanguage();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const founders = [
    { name: 'Salim', nameHe: 'סלים', nameAr: 'سليم', phone: '050-202-8834', role: language === 'he' ? 'מנהל פרויקטים' : 'مدير مشاريع' },
    { name: 'Sami', nameHe: 'סאמי', nameAr: 'سامي', phone: '050-224-1500', role: language === 'he' ? 'מנהל טכני' : 'مدير تقني' },
    { name: 'Wasim', nameHe: 'וסים', nameAr: 'وسيم', phone: '050-689-2087', role: language === 'he' ? 'מנהל עסקי' : 'مدير أعمال' },
  ];

  const values = [
    { icon: CheckCircle, text: t('about.value1') },
    { icon: Target, text: t('about.value2') },
    { icon: Shield, text: t('about.value3') },
    { icon: Users, text: t('about.value4') },
  ];

  const stats = [
    { number: '10+', label: language === 'he' ? 'שנות ניסיון' : 'سنوات خبرة' },
    { number: '500+', label: language === 'he' ? 'פרויקטים' : 'مشروع' },
    { number: '100%', label: language === 'he' ? 'שביעות רצון' : 'رضا العملاء' },
    { number: '24/7', label: language === 'he' ? 'זמינות' : 'توفر' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-hero section-padding">
        <div className="container-custom mx-auto text-center">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-6">
            {t('about.title')}
          </h1>
          <p className="text-secondary-foreground/80 text-xl max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
                {t('about.story')}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                {t('about.story.text')}
              </p>
              <Button asChild variant="cta" size="lg">
                <Link to={getLocalizedPath('/contact')}>
                  {t('contact.title')}
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="space-y-6">
              {/* Logo Image */}
              <div className="flex justify-center">
                <img 
                  src={logoFull} 
                  alt="SSW עבודות גבס ושיפוצים" 
                  className="h-40 md:h-48 w-auto rounded-xl shadow-elevated"
                />
              </div>
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="bg-card rounded-xl p-6 text-center shadow-card border border-border"
                  >
                    <div className="font-heading text-4xl md:text-5xl text-primary mb-2">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-muted">
        <div className="container-custom mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-12 text-center">
            {t('about.values')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 text-center shadow-card border border-border hover-lift"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl text-card-foreground">
                  {value.text}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-12 text-center">
            {language === 'he' ? 'הצוות שלנו' : 'فريقنا'}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {founders.map((founder) => (
              <div
                key={founder.name}
                className="bg-card rounded-xl p-8 text-center shadow-card border border-border hover-lift"
              >
                <div className="w-24 h-24 bg-gradient-orange rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-primary-foreground font-heading text-3xl">
                    {founder.name[0]}
                  </span>
                </div>
                <h3 className="font-heading text-2xl text-card-foreground mb-1">
                  {language === 'he' ? founder.nameHe : founder.nameAr}
                </h3>
                <p className="text-primary font-medium mb-2">{founder.role}</p>
                <a
                  href={`tel:${founder.phone.replace(/-/g, '')}`}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {founder.phone}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
