import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useProjects, Project } from '@/hooks/useProjects';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import ProjectForm, { SimpleProjectFormData } from '@/components/admin/ProjectForm';
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Star,
  Image,
  Loader2,
  Home,
} from 'lucide-react';

const AdminProjects = () => {
  const { signOut } = useAuth();
  const {
    projects,
    loading,
    createProjectWithMedia,
    updateProject,
    deleteProject,
    uploadMedia,
    deleteMedia,
    setPrimaryMedia,
    fetchProjects,
  } = useProjects();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    navigate('/admin/login');
  };

  const handleCreateProject = async (data: SimpleProjectFormData) => {
    setActionLoading(true);
    const { error } = await createProjectWithMedia(data.description, data.pendingFiles);
    setActionLoading(false);

    if (error) {
      toast({
        title: 'שגיאה',
        description: 'לא ניתן ליצור את הפרויקט',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'הפרויקט נוצר בהצלחה',
        description: 'تم إنشاء المشروع بنجاح',
      });
      setShowForm(false);
    }
  };

  const handleUpdateProject = async (data: SimpleProjectFormData) => {
    if (!editingProject) return;

    setActionLoading(true);
    const { error } = await updateProject(editingProject.id, {
      description_he: data.description,
      description_ar: data.description,
    });
    setActionLoading(false);

    if (error) {
      toast({
        title: 'שגיאה',
        description: 'לא ניתן לעדכן את הפרויקט',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'הפרויקט עודכן בהצלחה',
      });
      setEditingProject(null);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק את הפרויקט?')) return;

    const { error } = await deleteProject(id);

    if (error) {
      toast({
        title: 'שגיאה',
        description: 'לא ניתן למחוק את הפרויקט',
        variant: 'destructive',
      });
    } else {
      toast({
        title: 'הפרויקט נמחק בהצלחה',
      });
    }
  };

  const handleUploadMedia = async (file: File, type: 'image' | 'video') => {
    if (!editingProject) return;
    const { error } = await uploadMedia(editingProject.id, file, type);

    if (error) {
      toast({
        title: 'שגיאה',
        description: 'לא ניתן להעלות את הקובץ',
        variant: 'destructive',
      });
    } else {
      await fetchProjects();
      // Refresh editing project with new media
      const updated = projects.find((p) => p.id === editingProject.id);
      if (updated) setEditingProject({ ...updated });
    }
  };

  const handleDeleteMedia = async (mediaId: string, url: string) => {
    const { error } = await deleteMedia(mediaId, url);

    if (error) {
      toast({
        title: 'שגיאה',
        description: 'לא ניתן למחוק את הקובץ',
        variant: 'destructive',
      });
    }
  };

  const handleSetPrimaryMedia = async (mediaId: string) => {
    if (!editingProject) return;
    const { error } = await setPrimaryMedia(editingProject.id, mediaId);

    if (error) {
      toast({
        title: 'שגיאה',
        description: 'לא ניתן לעדכן את התמונה הראשית',
        variant: 'destructive',
      });
    }
  };

  const getPrimaryImage = (project: Project) => {
    const primary = project.media?.find((m) => m.is_primary && m.media_type === 'image');
    if (primary) return primary.url;
    const firstImage = project.media?.find((m) => m.media_type === 'image');
    return firstImage?.url || null;
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container-custom mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="font-heading text-3xl text-card-foreground">
            ניהול פרויקטים
          </h1>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href="/he">
                <Home className="w-4 h-4 ml-2" />
                לאתר
              </a>
            </Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 ml-2" />
              יציאה
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container-custom mx-auto px-4 py-8">
        {/* Actions */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-muted-foreground">
            {loading ? 'טוען...' : `${projects.length} פרויקטים`}
          </p>
          <Button variant="cta" onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4 ml-2" />
            הוסף פרויקט
          </Button>
        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-16 bg-card rounded-xl border border-border">
            <Image className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="font-heading text-2xl text-card-foreground mb-2">
              אין פרויקטים עדיין
            </h2>
            <p className="text-muted-foreground mb-6">
              הוסיפו את הפרויקט הראשון שלכם
            </p>
            <Button variant="cta" onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4 ml-2" />
              הוסף פרויקט
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-card rounded-xl overflow-hidden shadow-card border border-border"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                  {getPrimaryImage(project) ? (
                    <img
                      src={getPrimaryImage(project)!}
                      alt={project.title_he}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Image className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                  {project.is_featured && (
                    <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2 py-1 rounded text-sm flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      מומלץ
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-charcoal/80 text-primary-foreground px-2 py-1 rounded text-xs">
                    {project.media?.length || 0} קבצים
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-primary text-sm font-medium">
                    {project.category_he}
                  </span>
                  <h3 className="font-heading text-xl text-card-foreground mt-1">
                    {project.title_he}
                  </h3>
                  <div className="flex gap-2 mt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setEditingProject(project)}
                    >
                      <Pencil className="w-4 h-4 ml-2" />
                      עריכה
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteProject(project.id)}
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Create Form Modal */}
      {showForm && (
        <ProjectForm
          onSubmit={handleCreateProject}
          onClose={() => setShowForm(false)}
          loading={actionLoading}
        />
      )}

      {/* Edit Form Modal */}
      {editingProject && (
        <ProjectForm
          project={editingProject}
          onSubmit={handleUpdateProject}
          onUploadMedia={handleUploadMedia}
          onDeleteMedia={handleDeleteMedia}
          onSetPrimaryMedia={handleSetPrimaryMedia}
          onClose={() => setEditingProject(null)}
          loading={actionLoading}
        />
      )}
    </div>
  );
};

export default AdminProjects;
