import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { X, Upload, Image, Video, Star, Trash2, Loader2 } from 'lucide-react';
import { Project, ProjectFormData, ProjectMedia } from '@/hooks/useProjects';

interface ProjectFormProps {
  project?: Project | null;
  onSubmit: (data: ProjectFormData) => Promise<void>;
  onUploadMedia?: (file: File, type: 'image' | 'video') => Promise<void>;
  onDeleteMedia?: (mediaId: string, url: string) => Promise<void>;
  onSetPrimaryMedia?: (mediaId: string) => Promise<void>;
  onClose: () => void;
  loading?: boolean;
}

const ProjectForm = ({
  project,
  onSubmit,
  onUploadMedia,
  onDeleteMedia,
  onSetPrimaryMedia,
  onClose,
  loading = false,
}: ProjectFormProps) => {
  const [formData, setFormData] = useState<ProjectFormData>({
    title_he: project?.title_he || '',
    title_ar: project?.title_ar || '',
    description_he: project?.description_he || '',
    description_ar: project?.description_ar || '',
    category_he: project?.category_he || '',
    category_ar: project?.category_ar || '',
    is_featured: project?.is_featured || false,
  });
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit(formData);
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !onUploadMedia) return;

    setUploading(true);
    for (const file of Array.from(files)) {
      const type = file.type.startsWith('video/') ? 'video' : 'image';
      await onUploadMedia(file, type);
    }
    setUploading(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 bg-charcoal/90 z-50 flex items-center justify-center p-4">
      <div
        className="bg-card rounded-xl overflow-hidden max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        dir="rtl"
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-heading text-2xl text-card-foreground">
            {project ? 'עריכת פרויקט' : 'הוספת פרויקט חדש'}
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-muted rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted/80 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Titles */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title_he">כותרת (עברית)</Label>
              <Input
                id="title_he"
                name="title_he"
                value={formData.title_he}
                onChange={handleChange}
                required
                placeholder="הזינו כותרת בעברית"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="title_ar">כותרת (ערבית)</Label>
              <Input
                id="title_ar"
                name="title_ar"
                value={formData.title_ar}
                onChange={handleChange}
                required
                placeholder="أدخل العنوان بالعربية"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category_he">קטגוריה (עברית)</Label>
              <Input
                id="category_he"
                name="category_he"
                value={formData.category_he}
                onChange={handleChange}
                required
                placeholder="לדוגמה: גמר טורנקי"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category_ar">קטגוריה (ערבית)</Label>
              <Input
                id="category_ar"
                name="category_ar"
                value={formData.category_ar}
                onChange={handleChange}
                required
                placeholder="مثال: تشطيبات متكاملة"
              />
            </div>
          </div>

          {/* Descriptions */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="description_he">תיאור (עברית)</Label>
              <Textarea
                id="description_he"
                name="description_he"
                value={formData.description_he}
                onChange={handleChange}
                rows={3}
                placeholder="תיאור מפורט של הפרויקט"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description_ar">תיאור (ערבית)</Label>
              <Textarea
                id="description_ar"
                name="description_ar"
                value={formData.description_ar}
                onChange={handleChange}
                rows={3}
                placeholder="وصف تفصيلي للمشروع"
              />
            </div>
          </div>

          {/* Featured Toggle */}
          <div className="flex items-center gap-3">
            <Switch
              id="is_featured"
              checked={formData.is_featured}
              onCheckedChange={(checked) =>
                setFormData((prev) => ({ ...prev, is_featured: checked }))
              }
            />
            <Label htmlFor="is_featured" className="cursor-pointer">
              פרויקט מומלץ (יוצג ראשון)
            </Label>
          </div>

          {/* Media Upload - Only for existing projects */}
          {project && onUploadMedia && (
            <div className="space-y-4">
              <Label>תמונות ווידאו</Label>
              
              {/* Upload Button */}
              <div className="flex gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                >
                  {uploading ? (
                    <Loader2 className="w-4 h-4 animate-spin ml-2" />
                  ) : (
                    <Upload className="w-4 h-4 ml-2" />
                  )}
                  העלאת קבצים
                </Button>
              </div>

              {/* Media Grid */}
              {project.media && project.media.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {project.media.map((media: ProjectMedia) => (
                    <div
                      key={media.id}
                      className="relative group aspect-square rounded-lg overflow-hidden bg-muted"
                    >
                      {media.media_type === 'image' ? (
                        <img
                          src={media.url}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <video
                          src={media.url}
                          className="w-full h-full object-cover"
                        />
                      )}

                      {/* Media Type Badge */}
                      <div className="absolute top-2 right-2 bg-charcoal/80 rounded p-1">
                        {media.media_type === 'image' ? (
                          <Image className="w-4 h-4 text-primary-foreground" />
                        ) : (
                          <Video className="w-4 h-4 text-primary-foreground" />
                        )}
                      </div>

                      {/* Primary Badge */}
                      {media.is_primary && (
                        <div className="absolute top-2 left-2 bg-primary rounded p-1">
                          <Star className="w-4 h-4 text-primary-foreground" />
                        </div>
                      )}

                      {/* Actions */}
                      <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        {!media.is_primary && onSetPrimaryMedia && (
                          <button
                            type="button"
                            onClick={() => onSetPrimaryMedia(media.id)}
                            className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90"
                            title="הגדר כתמונה ראשית"
                          >
                            <Star className="w-4 h-4" />
                          </button>
                        )}
                        {onDeleteMedia && (
                          <button
                            type="button"
                            onClick={() => onDeleteMedia(media.id, media.url)}
                            className="w-8 h-8 bg-destructive rounded-full flex items-center justify-center text-destructive-foreground hover:bg-destructive/90"
                            title="מחק"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button type="submit" variant="cta" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin ml-2" />
                  שומר...
                </>
              ) : project ? (
                'שמור שינויים'
              ) : (
                'צור פרויקט'
              )}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              ביטול
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
