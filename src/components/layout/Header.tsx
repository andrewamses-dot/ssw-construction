import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Settings2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const switchLanguage = (lang: 'he' | 'ar') => {
    const currentPath = location.pathname.replace(/^\/(he|ar)/, '');
    setLanguage(lang);
    window.location.href = `/${lang}${currentPath || ''}`;
  };

  const navItems = [
    { key: 'nav.home', path: '/' },
    { key: 'nav.about', path: '/about' },
    { key: 'nav.services', path: '/services' },
    { key: 'nav.projects', path: '/projects' },
    { key: 'nav.testimonials', path: '/testimonials' },
    { key: 'nav.contact', path: '/contact' },
  ];

  const isRtl = language === 'he' || language === 'ar';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur-md border-b border-charcoal-light">
      <div className="container-custom mx-auto">
        <div className="flex items-center justify-between h-16 md:h-20 px-4">
          {/* Logo */}
          <Link to={getLocalizedPath('/')} className="flex items-center">
            <img 
              src={logo} 
              alt="SSW עבודות גבס ושיפוצים" 
              className="h-12 md:h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.key}
                to={getLocalizedPath(item.path)}
                className="text-secondary-foreground/80 hover:text-primary transition-colors font-medium text-sm"
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Language Switcher */}
            <div className="flex items-center bg-charcoal-light rounded-lg overflow-hidden">
              <button
                onClick={() => switchLanguage('he')}
                className={`px-2 md:px-3 py-1.5 text-sm font-medium transition-colors ${
                  language === 'he' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-secondary-foreground/70 hover:text-secondary-foreground'
                }`}
              >
                HE
              </button>
              <button
                onClick={() => switchLanguage('ar')}
                className={`px-2 md:px-3 py-1.5 text-sm font-medium transition-colors ${
                  language === 'ar' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-secondary-foreground/70 hover:text-secondary-foreground'
                }`}
              >
                AR
              </button>
            </div>

            {/* CTA Button */}
            <Button asChild variant="cta" size="sm" className="hidden md:flex">
              <Link to={getLocalizedPath('/quote')}>
                {t('nav.quote')}
              </Link>
            </Button>

            {/* Call Button */}
            <a
              href="tel:0502241500"
              className="hidden md:flex items-center gap-2 text-primary hover:text-orange-light transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-medium">050-224-1500</span>
            </a>

            {/* Admin Link */}
            <Link
              to="/admin/login"
              className="flex items-center gap-2 text-secondary-foreground/80 hover:text-primary transition-colors text-sm bg-charcoal-light/50 px-3 py-1.5 rounded-lg"
            >
              <Settings2 className="w-4 h-4" />
              {language === 'he' ? 'ניהול' : 'إدارة'}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-secondary-foreground"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-secondary border-t border-charcoal-light animate-slide-up">
            <nav className="flex flex-col py-4 px-4">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={getLocalizedPath(item.path)}
                  onClick={() => setIsMenuOpen(false)}
                  className="py-3 text-secondary-foreground/80 hover:text-primary transition-colors font-medium border-b border-charcoal-light last:border-0"
                >
                  {t(item.key)}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <Button asChild variant="cta" className="w-full">
                  <Link to={getLocalizedPath('/quote')} onClick={() => setIsMenuOpen(false)}>
                    {t('nav.quote')}
                  </Link>
                </Button>
                <a
                  href="tel:0502241500"
                  className="flex items-center justify-center gap-2 py-3 text-primary font-medium"
                >
                  <Phone className="w-5 h-5" />
                  050-224-1500
                </a>
                <Link
                  to="/admin/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-3 text-secondary-foreground/70 hover:text-primary font-medium border-t border-charcoal-light"
                >
                  <Settings2 className="w-5 h-5" />
                  {language === 'he' ? 'ניהול' : 'إدارة'}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
