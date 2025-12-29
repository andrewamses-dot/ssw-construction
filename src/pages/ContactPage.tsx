import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import logoFull from '@/assets/logo-full.png';

const ContactPage = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const contacts = [
    { name: 'Salim', nameDisplay: language === 'he' ? 'סלים' : 'سليم', phone: '050-202-8834', whatsapp: '972502028834' },
    { name: 'Sami', nameDisplay: language === 'he' ? 'סאמי' : 'سامي', phone: '050-224-1500', whatsapp: '972502241500' },
    { name: 'Wasim', nameDisplay: language === 'he' ? 'וסים' : 'وسيم', phone: '050-689-2087', whatsapp: '972506892087' },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: language === 'he' ? 'ההודעה נשלחה!' : 'تم إرسال الرسالة!',
      description: language === 'he' ? 'נחזור אליכם בהקדם האפשרי' : 'سنتواصل معكم في أقرب وقت ممكن',
    });
    
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-hero section-padding">
        <div className="container-custom mx-auto text-center">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-6">
            {t('contact.title')}
          </h1>
          <p className="text-secondary-foreground/80 text-xl max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              {/* Logo at top */}
              <div className="mb-8 flex justify-center lg:justify-start">
                <img 
                  src={logoFull} 
                  alt="SSW עבודות גבס ושיפוצים" 
                  className="h-32 md:h-40 w-auto rounded-xl shadow-card"
                />
              </div>
              
              <h2 className="font-heading text-3xl text-foreground mb-8">
                {language === 'he' ? 'דרכי יצירת קשר' : 'طرق التواصل'}
              </h2>

              {/* Team Contacts */}
              <div className="space-y-6 mb-8">
                {contacts.map((contact) => (
                  <div
                    key={contact.name}
                    className="bg-card rounded-xl p-6 shadow-card border border-border"
                  >
                    <h3 className="font-heading text-xl text-card-foreground mb-4">
                      {contact.nameDisplay}
                    </h3>
                    <div className="flex flex-wrap gap-4">
                      <a
                        href={`tel:${contact.phone.replace(/-/g, '')}`}
                        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        {contact.phone}
                      </a>
                      <a
                        href={`https://wa.me/${contact.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[#25D366] hover:text-[#20BD5A] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{t('contact.address')}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                  <a
                    href="mailto:info@sswconstruction.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    info@sswconstruction.com
                  </a>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-xl overflow-hidden shadow-card">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26825.94926741539!2d35.28851085!3d32.69785695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151c4e0e8a54a69d%3A0x66e3f59f1bf09b24!2sNazareth!5e0!3m2!1sen!2sil!4v1703847200000!5m2!1sen!2sil"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="SSW Construction Location"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="font-heading text-3xl text-foreground mb-8">
                {language === 'he' ? 'שלחו לנו הודעה' : 'أرسلوا لنا رسالة'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.name')}
                  </label>
                  <Input
                    required
                    placeholder={language === 'he' ? 'הזינו את שמכם' : 'أدخلوا اسمكم'}
                    className="bg-card border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.phone')}
                  </label>
                  <Input
                    required
                    type="tel"
                    placeholder="050-XXX-XXXX"
                    className="bg-card border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.email')}
                  </label>
                  <Input
                    type="email"
                    placeholder="email@example.com"
                    className="bg-card border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    {t('contact.message')}
                  </label>
                  <Textarea
                    required
                    rows={5}
                    placeholder={language === 'he' ? 'כתבו את הודעתכם כאן...' : 'اكتبوا رسالتكم هنا...'}
                    className="bg-card border-border resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  variant="cta"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    language === 'he' ? 'שולח...' : 'جارِ الإرسال...'
                  ) : (
                    <>
                      {t('contact.send')}
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
