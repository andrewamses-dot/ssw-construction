import { useState, useRef } from 'react';
import { Upload, X, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import logoFull from '@/assets/logo-full.png';

const QuotePage = () => {
  const { language, t } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const services = [
    { value: 'finishing', label: t('services.finishing') },
    { value: 'gypsum', label: t('services.gypsum') },
    { value: 'electrical', label: t('services.electrical') },
    { value: 'plumbing', label: t('services.plumbing') },
    { value: 'tiling', label: t('services.tiling') },
    { value: 'painting', label: t('services.painting') },
    { value: 'other', label: language === 'he' ? 'אחר' : 'آخر' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFiles(prev => [...prev, ...newFiles].slice(0, 5)); // Max 5 files
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSuccess(true);
    toast({
      title: language === 'he' ? 'הבקשה נשלחה בהצלחה!' : 'تم إرسال الطلب بنجاح!',
      description: t('quote.success'),
    });
    
    setIsSubmitting(false);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-background">
        <div className="text-center px-4">
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-heading text-4xl md:text-5xl text-foreground mb-4">
            {language === 'he' ? 'תודה רבה!' : 'شكراً جزيلاً!'}
          </h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
            {t('quote.success')}
          </p>
          <Button
            onClick={() => setIsSuccess(false)}
            variant="cta"
            size="lg"
          >
            {language === 'he' ? 'שלחו בקשה נוספת' : 'إرسال طلب آخر'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-hero section-padding">
        <div className="container-custom mx-auto text-center">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-6">
            {t('quote.title')}
          </h1>
          <p className="text-secondary-foreground/80 text-xl max-w-3xl mx-auto">
            {t('quote.subtitle')}
          </p>
        </div>
      </section>

      {/* Quote Form */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto max-w-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img 
              src={logoFull} 
              alt="SSW עבודות גבס ושיפוצים" 
              className="h-28 md:h-32 w-auto rounded-xl shadow-card"
            />
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t('contact.name')} *
              </label>
              <Input
                required
                placeholder={language === 'he' ? 'הזינו את שמכם' : 'أدخلوا اسمكم'}
                className="bg-card border-border"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t('contact.phone')} *
              </label>
              <Input
                required
                type="tel"
                placeholder="050-XXX-XXXX"
                className="bg-card border-border"
              />
            </div>

            {/* Email */}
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

            {/* Service Type */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t('quote.service')} *
              </label>
              <Select required>
                <SelectTrigger className="bg-card border-border">
                  <SelectValue placeholder={language === 'he' ? 'בחרו שירות' : 'اختاروا الخدمة'} />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.value} value={service.value}>
                      {service.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Project Description */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t('quote.description')} *
              </label>
              <Textarea
                required
                rows={5}
                placeholder={language === 'he' ? 'תארו את הפרויקט שלכם...' : 'صفوا مشروعكم...'}
                className="bg-card border-border resize-none"
              />
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {t('quote.upload')}
              </label>
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-primary/50 transition-colors bg-card"
              >
                <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground">
                  {t('quote.uploadText')}
                </p>
                <p className="text-sm text-muted-foreground/60 mt-1">
                  {language === 'he' ? 'עד 5 תמונות (JPG, PNG)' : 'حتى 5 صور (JPG, PNG)'}
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />

              {/* File Preview */}
              {files.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {files.map((file, index) => (
                    <div
                      key={index}
                      className="relative group w-20 h-20 rounded-lg overflow-hidden border border-border"
                    >
                      <img
                        src={URL.createObjectURL(file)}
                        alt={file.name}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="absolute inset-0 bg-charcoal/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                      >
                        <X className="w-5 h-5 text-primary-foreground" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="cta"
              size="lg"
              className="w-full py-6"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                language === 'he' ? 'שולח...' : 'جارِ الإرسال...'
              ) : (
                <>
                  {t('quote.submit')}
                  <Send className="w-5 h-5" />
                </>
              )}
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default QuotePage;
