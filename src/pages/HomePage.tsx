import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Clock, Award, CheckCircle, Play } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/hero-construction.jpg';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';
import logoFull from '@/assets/logo-full.png';
import companyVideo from '@/assets/company-video.mp4';
import serviceFinishing from '@/assets/service-finishing.jpg';
import serviceGypsum from '@/assets/service-gypsum.jpg';
import serviceElectrical from '@/assets/service-electrical.jpg';
import servicePlumbing from '@/assets/service-plumbing.jpg';
import serviceTiling from '@/assets/service-tiling.jpg';
import servicePainting from '@/assets/service-painting.jpg';

const VideoSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-charcoal">
      <div className="container-custom mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-4">
            {t('video.title')}
          </h2>
          <p className="text-secondary-foreground/70 text-lg max-w-2xl mx-auto">
            {t('video.subtitle')}
          </p>
        </div>

        {/* Video Player */}
        <div className="max-w-5xl mx-auto animate-slide-up">
          <div className="relative rounded-2xl overflow-hidden shadow-elevated border-2 border-primary/20 bg-charcoal-dark group">
            {/* Decorative corner accents */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-primary rounded-tl-2xl z-10" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-primary rounded-tr-2xl z-10" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-primary rounded-bl-2xl z-10" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-primary rounded-br-2xl z-10" />
            
            <video
              controls
              className="w-full aspect-video"
              poster={project1}
              preload="metadata"
            >
              <source src={companyVideo} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          
          {/* Play indicator text */}
          <div className="flex items-center justify-center gap-2 mt-6 text-secondary-foreground/60">
            <Play className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">
              {t('video.subtitle')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const HeroSection = () => {
  const { language, t } = useLanguage();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const trustBadges = [
    { icon: Clock, text: t('trust.experience') },
    { icon: Award, text: t('trust.projects') },
    { icon: CheckCircle, text: t('trust.satisfaction') },
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-l from-charcoal/95 via-charcoal/80 to-charcoal/60" />
      </div>

      {/* Content */}
      <div className="container-custom mx-auto relative z-10 px-4 py-20 md:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse-slow" />
            <span className="text-primary font-medium text-sm">
              {t('trust.experience')}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-6 animate-slide-up leading-tight">
            {t('hero.title')}
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-secondary-foreground/80 mb-8 max-w-2xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {t('hero.subtitle')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button asChild variant="hero" size="lg" className="px-8 py-6">
              <Link to={getLocalizedPath('/quote')}>
                {t('hero.cta')}
                <ArrowLeft className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg" className="px-8 py-6">
              <a href="tel:0502028834">
                <Phone className="w-5 h-5" />
                {t('hero.call')}
              </a>
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {trustBadges.map((badge, index) => (
              <div 
                key={index}
                className="flex items-center gap-2 text-secondary-foreground/70"
              >
                <badge.icon className="w-5 h-5 text-primary" />
                <span className="font-medium">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};

const ServicesPreview = () => {
  const { language, t } = useLanguage();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const services = [
    { key: 'finishing', icon: '🏠', image: serviceFinishing },
    { key: 'gypsum', icon: '🔲', image: serviceGypsum },
    { key: 'electrical', icon: '⚡', image: serviceElectrical },
    { key: 'plumbing', icon: '🔧', image: servicePlumbing },
    { key: 'tiling', icon: '🪨', image: serviceTiling },
    { key: 'painting', icon: '🎨', image: servicePainting },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            {t('services.title')}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.key}
              to={getLocalizedPath('/services')}
              className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-border"
            >
              {/* Service Image or Icon */}
              <div className="relative h-40 overflow-hidden">
                {service.image ? (
                  <img 
                    src={service.image} 
                    alt={t(`services.${service.key}`)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-charcoal to-charcoal-light flex items-center justify-center">
                    <span className="text-6xl opacity-50">{service.icon}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <div className="absolute bottom-3 right-3 text-3xl">{service.icon}</div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <h3 className="font-heading text-2xl text-card-foreground mb-2 group-hover:text-primary transition-colors">
                  {t(`services.${service.key}`)}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {t(`services.${service.key}.desc`)}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                  {t('services.learnMore')}
                  <ArrowLeft className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectsPreview = () => {
  const { language, t } = useLanguage();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const projects = [
    { image: project1, title: language === 'he' ? 'שיפוץ דירה יוקרתית' : 'تجديد شقة فاخرة' },
    { image: project2, title: language === 'he' ? 'בנייה מגורים' : 'بناء سكني' },
    { image: project3, title: language === 'he' ? 'עיצוב חדר אמבטיה' : 'تصميم حمام' },
  ];

  return (
    <section className="section-padding bg-muted">
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
            {t('projects.title')}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t('projects.subtitle')}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-heading text-xl text-primary-foreground">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button asChild variant="cta" size="lg">
            <Link to={getLocalizedPath('/projects')}>
              {t('projects.viewAll')}
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  const { language, t } = useLanguage();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  return (
    <section className="section-padding bg-hero">
      <div className="container-custom mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Logo */}
          <div className="lg:w-1/3">
            <img 
              src={logoFull} 
              alt="SSW עבודות גבס ושיפוצים" 
              className="h-48 md:h-56 lg:h-64 w-auto rounded-xl shadow-elevated mx-auto"
            />
          </div>
          
          {/* Content */}
          <div className="lg:w-2/3 text-center lg:text-start">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-primary-foreground mb-6">
              {language === 'he' ? 'מוכנים להתחיל?' : 'جاهزون للبدء؟'}
            </h2>
            <p className="text-secondary-foreground/80 text-lg mb-8 max-w-2xl">
              {language === 'he' 
                ? 'קבלו הצעת מחיר חינמית ללא התחייבות. נשמח לעזור בפרויקט הבא שלכם!'
                : 'احصلوا على عرض سعر مجاني بدون التزام. يسعدنا مساعدتكم في مشروعكم القادم!'
              }
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <Button asChild variant="hero" size="lg" className="px-8 py-6">
                <Link to={getLocalizedPath('/quote')}>
                  {t('hero.cta')}
                  <ArrowLeft className="w-5 h-5" />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg" className="px-8 py-6">
                <a href="tel:0502028834">
                  <Phone className="w-5 h-5" />
                  050-202-8834
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MapSection = () => {
  const { t } = useLanguage();

  return (
    <section className="section-padding bg-background">
      <div className="container-custom mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-4">
            {t('contact.address')}
          </h2>
        </div>
        <div className="rounded-xl overflow-hidden shadow-elevated">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26825.94926741539!2d35.28851085!3d32.69785695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151c4e0e8a54a69d%3A0x66e3f59f1bf09b24!2sNazareth!5e0!3m2!1sen!2sil!4v1703847200000!5m2!1sen!2sil"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="SSW Construction Location"
          />
        </div>
      </div>
    </section>
  );
};

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <VideoSection />
      <ServicesPreview />
      <ProjectsPreview />
      <CTASection />
      <MapSection />
    </>
  );
};

export default HomePage;
