import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, LogIn, UserPlus, Crown } from 'lucide-react';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';

const authSchema = z.object({
  email: z.string().email('כתובת אימייל לא תקינה'),
  password: z.string().min(6, 'סיסמה חייבת להכיל לפחות 6 תווים'),
});

const AdminAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  
  const { signIn, signUp, user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (!loading && user && isAdmin) {
      navigate('/admin/projects');
    }
  }, [user, isAdmin, loading, navigate]);

  const validateForm = () => {
    try {
      authSchema.parse({ email, password });
      setErrors({});
      return true;
    } catch (err) {
      if (err instanceof z.ZodError) {
        const fieldErrors: { email?: string; password?: string } = {};
        err.errors.forEach((error) => {
          if (error.path[0] === 'email') fieldErrors.email = error.message;
          if (error.path[0] === 'password') fieldErrors.password = error.message;
        });
        setErrors(fieldErrors);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setSubmitting(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast({
              title: 'שגיאה',
              description: 'אימייל או סיסמה שגויים',
              variant: 'destructive',
            });
          } else {
            toast({
              title: 'שגיאה',
              description: error.message,
              variant: 'destructive',
            });
          }
        } else {
          toast({
            title: 'התחברת בהצלחה',
            description: 'מעביר ללוח הבקרה...',
          });
        }
      } else {
        const { error, data } = await signUp(email, password);
        if (error) {
          if (error.message.includes('User already registered')) {
            toast({
              title: 'שגיאה',
              description: 'משתמש עם אימייל זה כבר קיים',
              variant: 'destructive',
            });
          } else {
            toast({
              title: 'שגיאה',
              description: error.message,
              variant: 'destructive',
            });
          }
        } else if (data?.user) {
          // Try to make first user an admin automatically
          const { error: roleError } = await supabase
            .from('user_roles')
            .insert({ user_id: data.user.id, role: 'admin' });
          
          if (!roleError) {
            toast({
              title: 'ברוך הבא!',
              description: 'הפכת למנהל הראשון של המערכת',
            });
            // Sign in to refresh the session with the new role
            await signIn(email, password);
          } else {
            toast({
              title: 'נרשמת בהצלחה',
              description: 'פנה למנהל המערכת להוספת הרשאות מנהל',
            });
            setIsLogin(true);
          }
        }
      }
    } catch (err) {
      toast({
        title: 'שגיאה',
        description: 'אירעה שגיאה. נסה שוב מאוחר יותר.',
        variant: 'destructive',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4" dir="rtl">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-xl shadow-elevated p-8 border border-border">
          <div className="text-center mb-8">
            <h1 className="font-heading text-4xl text-card-foreground mb-2">
              לוח בקרה
            </h1>
            <p className="text-muted-foreground">
              {isLogin ? 'התחברו לניהול הפרויקטים' : 'צרו חשבון מנהל חדש'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">אימייל</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                required
                className={errors.email ? 'border-destructive' : ''}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">סיסמה</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className={errors.password ? 'border-destructive' : ''}
              />
              {errors.password && (
                <p className="text-sm text-destructive">{errors.password}</p>
              )}
            </div>

            <Button
              type="submit"
              variant="cta"
              size="lg"
              className="w-full"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin ml-2" />
                  {isLogin ? 'מתחבר...' : 'נרשם...'}
                </>
              ) : (
                <>
                  {isLogin ? (
                    <>
                      <LogIn className="w-4 h-4 ml-2" />
                      התחבר
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-4 h-4 ml-2" />
                      הרשמה
                    </>
                  )}
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline text-sm"
            >
              {isLogin ? 'אין לך חשבון? הירשם' : 'יש לך חשבון? התחבר'}
            </button>
          </div>

          <div className="mt-4 text-center">
            <a
              href="/he"
              className="text-muted-foreground hover:text-foreground text-sm"
            >
              חזרה לאתר
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAuth;
