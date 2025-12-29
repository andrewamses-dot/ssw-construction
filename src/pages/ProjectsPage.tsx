import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight, Play, Loader2, Settings } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useProjects, Project } from '@/hooks/useProjects';
import project1 from '@/assets/project-1.jpg';
import project2 from '@/assets/project-2.jpg';
import project3 from '@/assets/project-3.jpg';

const ProjectsPage = () => {
  const { language, t } = useLanguage();
  const { projects, loading } = useProjects();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);

  const getLocalizedPath = (path: string) => {
    const basePath = path === '/' ? '' : path;
    return language === 'ar' ? `/ar${basePath}` : `/he${basePath}`;
  };

  // Fallback static projects when database is empty
  const staticProjects = [
    {
      id: 'static-1',
      image: project1,
      title_he: 'שיפוץ דירה יוקרתית',
      title_ar: 'تجديد شقة فاخرة',
      category_he: 'גמר טורנקי',
      category_ar: 'تشطيبات متكاملة',
      description_he: 'שיפוץ מלא של דירת 4 חדרים כולל מטבח, אמבטיות ותאורה',
      description_ar: 'تجديد كامل لشقة 4 غرف شامل المطبخ والحمامات والإضاءة',
    },
    {
      id: 'static-2',
      image: project2,
      title_he: 'בנייה מגורים',
      title_ar: 'بناء سكني',
      category_he: 'בנייה חדשה',
      category_ar: 'بناء جديد',
      description_he: 'בניית בית פרטי מודרני בן 2 קומות',
      description_ar: 'بناء منزل خاص حديث من طابقين',
    },
    {
      id: 'static-3',
      image: project3,
      title_he: 'עיצוב חדר אמבטיה',
      title_ar: 'تصميم حمام',
      category_he: 'ריצוף ואינסטלציה',
      category_ar: 'بلاط وسباكة',
      description_he: 'עיצוב וביצוע חדר אמבטיה יוקרתי',
      description_ar: 'تصميم وتنفيذ حمام فاخر',
    },
  ];

  const getPrimaryImage = (project: Project) => {
    const primary = project.media?.find((m) => m.is_primary && m.media_type === 'image');
    if (primary) return primary.url;
    const firstImage = project.media?.find((m) => m.media_type === 'image');
    return firstImage?.url || null;
  };

  const displayProjects = projects.length > 0 ? projects : null;

  const handleNextMedia = () => {
    if (!selectedProject?.media) return;
    setCurrentMediaIndex((prev) =>
      prev === selectedProject.media!.length - 1 ? 0 : prev + 1
    );
  };

  const handlePrevMedia = () => {
    if (!selectedProject?.media) return;
    setCurrentMediaIndex((prev) =>
      prev === 0 ? selectedProject.media!.length - 1 : prev - 1
    );
  };

  const renderProjectCard = (project: Project | typeof staticProjects[0], index: number, isDemo = false) => {
    const isDbProject = 'media' in project;
    const image = isDbProject ? getPrimaryImage(project as Project) : (project as typeof staticProjects[0]).image;
    const title = language === 'he' ? project.title_he : project.title_ar;
    const category = language === 'he' ? project.category_he : project.category_ar;
    const description = language === 'he' ? project.description_he : project.description_ar;

    return (
      <div
        key={project.id || index}
        onClick={() => isDbProject && setSelectedProject(project as Project)}
        className={`group ${isDbProject ? 'cursor-pointer' : ''} bg-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 border border-border relative`}
      >
        {/* Demo Badge */}
        {isDemo && (
          <Badge 
            variant="secondary" 
            className="absolute top-3 right-3 z-10 bg-muted/90 text-muted-foreground text-xs"
          >
            {language === 'he' ? 'דוגמה' : 'تجريبي'}
          </Badge>
        )}
        
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-hero">
              <span className="text-primary-foreground/50 font-heading text-4xl">
                SSW
              </span>
            </div>
          )}
        </div>
        <div className="p-6">
          <span className="text-primary text-sm font-medium">{category}</span>
          <h3 className="font-heading text-2xl text-card-foreground mt-1 mb-2">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm">{description}</p>
        </div>
      </div>
    );
  };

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
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              {/* Show message when no DB projects */}
              {!displayProjects && (
                <div className="bg-muted/50 border border-border rounded-xl p-6 mb-8 text-center">
                  <Settings className="w-10 h-10 text-primary mx-auto mb-3" />
                  <p className="text-foreground font-medium mb-2">
                    {language === 'he' 
                      ? 'לא נמצאו מפרויקטים במערכת - מוצגים פרויקטים לדוגמה'
                      : 'لا توجد مشاريع في النظام - يتم عرض مشاريع تجريبية'}
                  </p>
                  <Link 
                    to="/admin/login" 
                    className="text-primary hover:underline text-sm inline-flex items-center gap-1"
                  >
                    {language === 'he' ? 'הוסף מפרויקטים מלוח הניהול' : 'أضف مشاريع من لوحة التحكم'}
                    <ArrowLeft className="w-3 h-3" />
                  </Link>
                </div>
              )}
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayProjects
                  ? displayProjects.map((project, index) => renderProjectCard(project, index))
                  : staticProjects.map((project, index) => renderProjectCard(project, index, true))}
              </div>
            </>
          )}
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
              : 'تواصلوا معنا الآن واحصلوا على عرض سعر مجاني'}
          </p>
          <Button asChild variant="cta" size="lg">
            <Link to={getLocalizedPath('/quote')}>
              {t('hero.cta')}
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Modal for DB Projects */}
      {selectedProject && (
        <div
          className="fixed inset-0 bg-charcoal/90 z-50 flex items-center justify-center p-4"
          onClick={() => {
            setSelectedProject(null);
            setCurrentMediaIndex(0);
          }}
        >
          <div
            className="bg-card rounded-xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Media Gallery */}
            <div className="relative">
              {selectedProject.media && selectedProject.media.length > 0 ? (
                <>
                  {selectedProject.media[currentMediaIndex].media_type === 'image' ? (
                    <img
                      src={selectedProject.media[currentMediaIndex].url}
                      alt={language === 'he' ? selectedProject.title_he : selectedProject.title_ar}
                      className="w-full aspect-video object-cover"
                    />
                  ) : (
                    <div className="relative aspect-video bg-charcoal">
                      <video
                        src={selectedProject.media[currentMediaIndex].url}
                        controls
                        className="w-full h-full object-contain"
                      />
                    </div>
                  )}

                  {/* Navigation Arrows */}
                  {selectedProject.media.length > 1 && (
                    <>
                      <button
                        onClick={handlePrevMedia}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-charcoal/80 rounded-full flex items-center justify-center text-primary-foreground hover:bg-charcoal transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <button
                        onClick={handleNextMedia}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-charcoal/80 rounded-full flex items-center justify-center text-primary-foreground hover:bg-charcoal transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Media Counter */}
                  {selectedProject.media.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-charcoal/80 text-primary-foreground px-3 py-1 rounded-full text-sm">
                      {currentMediaIndex + 1} / {selectedProject.media.length}
                    </div>
                  )}

                  {/* Video Indicator */}
                  {selectedProject.media[currentMediaIndex].media_type === 'video' && (
                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-2 py-1 rounded text-sm flex items-center gap-1">
                      <Play className="w-3 h-3" />
                      וידאו
                    </div>
                  )}
                </>
              ) : (
                <div className="w-full aspect-video bg-gradient-hero flex items-center justify-center">
                  <span className="text-primary-foreground/50 font-heading text-6xl">
                    SSW
                  </span>
                </div>
              )}

              <button
                onClick={() => {
                  setSelectedProject(null);
                  setCurrentMediaIndex(0);
                }}
                className="absolute top-4 left-4 w-10 h-10 bg-charcoal/80 rounded-full flex items-center justify-center text-primary-foreground hover:bg-charcoal transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnails */}
            {selectedProject.media && selectedProject.media.length > 1 && (
              <div className="flex gap-2 p-4 overflow-x-auto bg-muted">
                {selectedProject.media.map((media, index) => (
                  <button
                    key={media.id}
                    onClick={() => setCurrentMediaIndex(index)}
                    className={`relative flex-shrink-0 w-16 h-16 rounded overflow-hidden border-2 transition-colors ${
                      index === currentMediaIndex
                        ? 'border-primary'
                        : 'border-transparent'
                    }`}
                  >
                    {media.media_type === 'image' ? (
                      <img
                        src={media.url}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-charcoal flex items-center justify-center">
                        <Play className="w-4 h-4 text-primary-foreground" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Content */}
            <div className="p-6 md:p-8">
              <span className="text-primary font-medium">
                {language === 'he'
                  ? selectedProject.category_he
                  : selectedProject.category_ar}
              </span>
              <h2 className="font-heading text-3xl md:text-4xl text-card-foreground mt-2 mb-4">
                {language === 'he'
                  ? selectedProject.title_he
                  : selectedProject.title_ar}
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                {language === 'he'
                  ? selectedProject.description_he
                  : selectedProject.description_ar}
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
