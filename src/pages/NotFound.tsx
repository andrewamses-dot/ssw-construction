import { useLocation, Link } from "react-router-dom";
import { useEffect, useMemo } from "react";

const NotFound = () => {
  const location = useLocation();

  // Detect language from current path
  const language = useMemo(() => {
    if (location.pathname.startsWith('/ar')) return 'ar';
    return 'he';
  }, [location.pathname]);

  const homePath = language === 'ar' ? '/ar' : '/he';
  const isRtl = language === 'he' || language === 'ar';

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="text-center">
        <h1 className="mb-4 text-6xl font-bold text-primary">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">
          {language === 'he' ? 'הדף לא נמצא' : 'الصفحة غير موجودة'}
        </p>
        <Link to={homePath} className="text-primary underline hover:text-primary/90 text-lg">
          {language === 'he' ? 'חזרה לדף הבית' : 'العودة للصفحة الرئيسية'}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
