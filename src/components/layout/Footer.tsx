import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { language, t } = useLanguage();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const contacts = [
    { name: 'Sami', phone: '050-224-1500', whatsapp: '972502241500' },
    { name: 'Salim', phone: '050-202-8834', whatsapp: '972502028834' },
    { name: 'Wasim', phone: '050-689-2087', whatsapp: '972506892087' },
  ];

  const quickLinks = [
    { key: 'nav.home', path: '/' },
    { key: 'nav.about', path: '/about' },
    { key: 'nav.services', path: '/services' },
    { key: 'nav.projects', path: '/projects' },
    { key: 'nav.contact', path: '/contact' },
    { key: 'nav.quote', path: '/quote' },
  ];

  const services = [
    'services.finishing',
    'services.gypsum',
    'services.electrical',
    'services.plumbing',
    'services.tiling',
    'services.painting',
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container-custom mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-orange rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-heading text-2xl">SSW</span>
              </div>
              <div>
                <h3 className="font-heading text-xl text-primary-foreground">
                  {language === 'he' ? 'SSW קבלנות ובנייה' : 'SSW للإنشاءات والمقاولات'}
                </h3>
              </div>
            </div>
            <p className="text-secondary-foreground/70 leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-charcoal-light rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-charcoal-light rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4">
              {language === 'he' ? 'קישורים מהירים' : 'روابط سريعة'}
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <Link
                    to={getLocalizedPath(link.path)}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4">
              {t('services.title')}
            </h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to={getLocalizedPath('/services')}
                    className="text-secondary-foreground/70 hover:text-primary transition-colors"
                  >
                    {t(service)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg text-primary-foreground mb-4">
              {t('contact.title')}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-secondary-foreground/70">{t('contact.address')}</span>
              </li>
              {contacts.map((contact) => (
                <li key={contact.name} className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <span className="text-secondary-foreground/50 text-sm">{contact.name}: </span>
                    <a
                      href={`tel:${contact.phone.replace(/-/g, '')}`}
                      className="text-secondary-foreground/70 hover:text-primary transition-colors"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a
                  href="mailto:info@sswconstruction.com"
                  className="text-secondary-foreground/70 hover:text-primary transition-colors"
                >
                  info@sswconstruction.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-charcoal-light">
        <div className="container-custom mx-auto py-6 px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-secondary-foreground/50 text-sm">
              © {new Date().getFullYear()} SSW Construction & Contracting. {t('footer.rights')}.
            </p>
            <p className="text-secondary-foreground/50 text-sm">
              {language === 'he' ? 'נבנה באהבה בנצרת' : 'بُني بحب في الناصرة'} 🧡
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
