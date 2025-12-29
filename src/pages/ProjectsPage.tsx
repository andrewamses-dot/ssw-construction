import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const ProjectsPage = () => {
  const { language, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  const projects = [
    {
      image: project1,
      title: language === 'he' ? 'שיפוץ דירה יוקרתית' : 'تجديد شقة فاخرة',
      category: language === 'he' ? 'גמר טורנקי' : 'تشطيبات متكاملة',
      description: language === 'he' 
        ? 'שיפוץ מלא של דירת 4 חדרים כולל מטבח, אמבטיות ותאורה'
        : 'تجديد كامل لشقة 4 غرف شامل المطبخ والحمامات والإضاءة',
    },
    {
      image: project2,
      title: language === 'he' ? 'בנייה מגורים' : 'بناء سكني',
      category: language === 'he' ? 'בנייה חדשה' : 'بناء جديد',
      description: language === 'he' 
        ? 'בניית בית פרטי מודרני בן 2 קומות'
        : 'بناء منزل خاص حديث من طابقين',
    },
    {
      image: project3,
      title: language === 'he' ? 'עיצוב חדר אמבטיה' : 'تصميم حمام',
      category: language === 'he' ? 'ריצוף ואינסטלציה' : 'بلاط وسباكة',
      description: language === 'he' 
        ? 'עיצוב וביצוע חדר אמבטיה יוקרתי'
        : 'تصميم وتنفيذ حمام فاخر',
    },
    {
      image: project1,
      title: language === 'he' ? 'משרד מודרני' : 'مكتب حديث',
      category: language === 'he' ? 'גמר טורנקי' : 'تشطيبات متكاملة',
      description: language === 'he' 
        ? 'עיצוב וביצוע משרד עורכי דין מודרני'
        : 'تصميم وتنفيذ مكتب محاماة حديث',
    },
    {
      image: project2,
      title: language === 'he' ? 'וילה בנצרת' : 'فيلا في الناصرة',
      category: language === 'he' ? 'בנייה חדשה' : 'بناء جديد',
      description: language === 'he' 
        ? 'בניית וילה פרטית עם בריכה ופיתוח שטח'
        : 'بناء فيلا خاصة مع مسبح وتطوير الموقع',
    },
    {
      image: project3,
      title: language === 'he' ? 'מטבח יוקרתי' : 'مطبخ فاخر',
      category: language === 'he' ? 'גמר טורנקי' : 'تشطيبات متكاملة',
      description: language === 'he' 
        ? 'עיצוב והתקנת מטבח איטלקי יוקרתי'
        : 'تصميم وتركيب مطبخ إيطالي فاخر',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-hero section-padding">
        <div className="container-custom mx-auto text-center">
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-primary-foreground mb-6">
            {t('projects.title')}
          </h1>
          <p className="text-secondary-foreground/80 text-xl max-w-3xl mx-auto">
            {t('projects.subtitle')}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                onClick={() => setSelectedProject(index)}
                className="group cursor-pointer bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 border border-border"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <span className="text-primary text-sm font-medium">
                    {project.category}
                  </span>
                  <h3 className="font-heading text-2xl text-card-foreground mt-1 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-muted">
        <div className="container-custom mx-auto text-center">
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-6">
            {language === 'he' ? 'רוצים פרויקט כזה?' : 'تريدون مشروعاً مثل هذا؟'}
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            {language === 'he' 
              ? 'צרו איתנו קשר עכשיו וקבלו הצעת מחיר חינם'
              : 'تواصلوا معنا الآن واحصلوا على عرض سعر مجاني'
            }
          </p>
          <Button asChild variant="cta" size="lg">
            <Link to={getLocalizedPath('/quote')}>
              {t('hero.cta')}
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Modal */}
      {selectedProject !== null && (
        <div 
          className="fixed inset-0 bg-charcoal/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-card rounded-xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={projects[selectedProject].image}
                alt={projects[selectedProject].title}
                className="w-full aspect-video object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 left-4 w-10 h-10 bg-charcoal/80 rounded-full flex items-center justify-center text-primary-foreground hover:bg-charcoal transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 md:p-8">
              <span className="text-primary font-medium">
                {projects[selectedProject].category}
              </span>
              <h2 className="font-heading text-3xl md:text-4xl text-card-foreground mt-2 mb-4">
                {projects[selectedProject].title}
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                {projects[selectedProject].description}
              </p>
              <Button asChild variant="cta" size="lg">
                <Link to={getLocalizedPath('/quote')}>
                  {t('nav.quote')}
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsPage;
