import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const FloatingCTA = () => {
  const { t } = useLanguage();

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      'שלום, אשמח לקבל הצעת מחיר לפרויקט שלי.'
    );
    window.open(`https://wa.me/972502241500?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3">
      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="group flex items-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white px-4 py-3 rounded-full shadow-elevated transition-all duration-300 hover:scale-105"
        aria-label="Contact via WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="font-medium hidden sm:inline-block">
          {t('cta.whatsapp')}
        </span>
      </button>
    </div>
  );
};

export default FloatingCTA;
