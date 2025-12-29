import { Link } from 'react-router-dom';
import { Star, Quote, ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const TestimonialsPage = () => {
  const { language, t } = useLanguage();

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const testimonials = [
    {
      name: language === 'he' ? 'מוחמד חאלד' : 'محمد خالد',
      location: language === 'he' ? 'נצרת' : 'الناصرة',
      text: language === 'he' 
        ? 'עבודה מקצועית ברמה הגבוהה ביותר. הצוות היה אדיב, מקצועי ועמד בכל הזמנים. ממליץ בחום!'
        : 'عمل مهني بأعلى مستوى. الفريق كان لطيفاً، محترفاً والتزم بجميع المواعيد. أنصح بشدة!',
      rating: 5,
      project: language === 'he' ? 'שיפוץ דירה' : 'تجديد شقة',
    },
    {
      name: language === 'he' ? 'אחמד נאסר' : 'أحمد ناصر',
      location: language === 'he' ? 'נצרת עילית' : 'الناصرة العليا',
      text: language === 'he' 
        ? 'ביצעו לנו עבודות גבס וחשמל. התוצאה מדהימה! המחיר היה הוגן והשירות מעולה.'
        : 'قاموا بأعمال الجبس والكهرباء لنا. النتيجة مذهلة! السعر كان عادلاً والخدمة ممتازة.',
      rating: 5,
      project: language === 'he' ? 'גבס וחשמל' : 'جبس وكهرباء',
    },
    {
      name: language === 'he' ? 'סנאא עבד' : 'سناء عبد',
      location: language === 'he' ? 'כפר כנא' : 'كفر كنا',
      text: language === 'he' 
        ? 'שיפצנו את הבית כולו עם SSW והתוצאה עלתה על כל הציפיות. צוות מקצועי ואמין.'
        : 'جددنا البيت كله مع SSW والنتيجة فاقت جميع التوقعات. فريق محترف وموثوق.',
      rating: 5,
      project: language === 'he' ? 'שיפוץ כללי' : 'تجديد شامل',
    },
    {
      name: language === 'he' ? 'יוסף אבו-לילה' : 'يوسف أبو ليلى',
      location: language === 'he' ? 'יפיע' : 'يافة الناصرة',
      text: language === 'he' 
        ? 'עבודת ריצוף מדהימה! הריצופים הונחו בצורה מושלמת והתוצאה נראית פנטסטית.'
        : 'عمل بلاط مذهل! تم وضع البلاط بشكل مثالي والنتيجة تبدو رائعة.',
      rating: 5,
      project: language === 'he' ? 'ריצוף' : 'تبليط',
    },
    {
      name: language === 'he' ? 'מרים דהאן' : 'مريم دهان',
      location: language === 'he' ? 'נצרת' : 'الناصرة',
      text: language === 'he' 
        ? 'צביעה מקצועית של כל הבית. הצבעים מדויקים והגימור מושלם. תודה רבה!'
        : 'دهان احترافي لكل البيت. الألوان دقيقة والتشطيب مثالي. شكراً جزيلاً!',
      rating: 5,
      project: language === 'he' ? 'צביעה' : 'دهان',
    },
    {
      name: language === 'he' ? 'עלי חוסין' : 'علي حسين',
      location: language === 'he' ? 'טורעאן' : 'طرعان',
      text: language === 'he' 
        ? 'הם בנו לנו בית מהיסוד! התהליך היה חלק, המחיר הוגן והתוצאה - בית החלומות שלנו.'
        : 'بنوا لنا بيتاً من الأساس! العملية كانت سلسة، السعر عادل والنتيجة - بيت أحلامنا.',
      rating: 5,
      project: language === 'he' ? 'בנייה מלאה' : 'بناء كامل',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-hero section-padding">
        <div className="container-custom mx-auto text-center">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-6">
            {t('testimonials.title')}
          </h1>
          <p className="text-secondary-foreground/80 text-xl max-w-3xl mx-auto">
            {t('testimonials.subtitle')}
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-card border border-border hover-lift"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-primary/30 mb-4" />
                <p className="text-muted-foreground leading-relaxed mb-6">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-heading text-lg text-card-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.location} • {testimonial.project}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-hero">
        <div className="container-custom mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-primary-foreground mb-6">
            {language === 'he' ? 'הצטרפו ללקוחות המרוצים שלנו' : 'انضموا لعملائنا الراضين'}
          </h2>
          <p className="text-secondary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
            {language === 'he' 
              ? 'קבלו הצעת מחיר חינם ותחילו את הפרויקט שלכם עוד היום'
              : 'احصلوا على عرض سعر مجاني وابدأوا مشروعكم اليوم'
            }
          </p>
          <Button asChild variant="hero" size="lg" className="px-8 py-6">
            <Link to={getLocalizedPath('/quote')}>
              {t('hero.cta')}
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default TestimonialsPage;
