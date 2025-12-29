import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { X, Upload, Image, Video, Star, Trash2, Loader2 } from 'lucide-react';
import { Project, ProjectMedia } from '@/hooks/useProjects';

export interface SimpleProjectFormData {
  description: string;
  pendingFiles: File[];
}

interface ProjectFormProps {
  project?: Project | null;
  onSubmit: (data: SimpleProjectFormData) => Promise<void>;
  onUploadMedia?: (file: File, type: 'image' | 'video') => Promise<void>;
  onDeleteMedia?: (mediaId: string, url: string) => Promise<void>;
  onSetPrimaryMedia?: (mediaId: string) => Promise<void>;
  onClose: () => void;
  loading?: boolean;
}

interface PendingFile {
  file: File;
  preview: string;
  type: 'image' | 'video';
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
  const [description, setDescription] = useState(project?.description_he || project?.description_ar || '');
  const [pendingFiles, setPendingFiles] = useState<PendingFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit({
      description,
      pendingFiles: pendingFiles.map(pf => pf.file),
    });
  };

  const addFiles = useCallback((files: FileList | File[]) => {
    const newFiles: PendingFile[] = [];
    
    Array.from(files).forEach(file => {
      const type = file.type.startsWith('video/') ? 'video' : 'image';
      const preview = URL.createObjectURL(file);
      newFiles.push({ file, preview, type });
    });
    
    setPendingFiles(prev => [...prev, ...newFiles]);
  }, []);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    if (project && onUploadMedia) {
      // For existing projects, upload immediately
      setUploading(true);
      for (const file of Array.from(files)) {
        const type = file.type.startsWith('video/') ? 'video' : 'image';
        await onUploadMedia(file, type);
      }
      setUploading(false);
    } else {
      // For new projects, store locally
      addFiles(files);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (!files.length) return;

    if (project && onUploadMedia) {
      setUploading(true);
      for (const file of Array.from(files)) {
        const type = file.type.startsWith('video/') ? 'video' : 'image';
        await onUploadMedia(file, type);
      }
      setUploading(false);
    } else {
      addFiles(files);
    }
  };

  const removePendingFile = (index: number) => {
    setPendingFiles(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  };

  const totalMediaCount = (project?.media?.length || 0) + pendingFiles.length;

  return (
    <div className="fixed inset-0 bg-charcoal/90 z-50 flex items-center justify-center p-4">
      <div
        className="bg-card rounded-xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto"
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
          {/* Upload Area */}
          <div className="space-y-4">
            <Label className="text-lg">صور وفيديوهات / תמונות ווידאו</Label>
            
            {/* Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`
                border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all
                ${isDragOver 
                  ? 'border-primary bg-primary/10' 
                  : 'border-border hover:border-primary/50 hover:bg-muted/50'
                }
              `}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
              
              {uploading ? (
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  <p className="text-muted-foreground">جاري الرفع... / מעלה...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-card-foreground font-medium">
                      اضغط أو اسحب الملفات هنا
                    </p>
                    <p className="text-muted-foreground text-sm mt-1">
                      לחץ או גרור קבצים לכאן
                    </p>
                  </div>
                  <p className="text-muted-foreground text-xs">
                    صور وفيديوهات (JPG, PNG, MP4, MOV)
                  </p>
                </div>
              )}
            </div>

            {/* Pending Files Preview (for new projects) */}
            {pendingFiles.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  ملفات مختارة ({pendingFiles.length}) / קבצים נבחרו
                </p>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {pendingFiles.map((pf, index) => (
                    <div
                      key={index}
                      className="relative group aspect-square rounded-lg overflow-hidden bg-muted"
                    >
                      {pf.type === 'image' ? (
                        <img
                          src={pf.preview}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <video
                          src={pf.preview}
                          className="w-full h-full object-cover"
                        />
                      )}
                      
                      {/* Type Badge */}
                      <div className="absolute top-2 right-2 bg-charcoal/80 rounded p-1">
                        {pf.type === 'image' ? (
                          <Image className="w-3 h-3 text-primary-foreground" />
                        ) : (
                          <Video className="w-3 h-3 text-primary-foreground" />
                        )}
                      </div>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => removePendingFile(index)}
                        className="absolute top-2 left-2 w-6 h-6 bg-destructive rounded-full flex items-center justify-center text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Existing Media Grid (for editing) */}
            {project && project.media && project.media.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  ملفات مرفوعة ({project.media.length}) / קבצים שהועלו
                </p>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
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
                          <Image className="w-3 h-3 text-primary-foreground" />
                        ) : (
                          <Video className="w-3 h-3 text-primary-foreground" />
                        )}
                      </div>

                      {/* Primary Badge */}
                      {media.is_primary && (
                        <div className="absolute top-2 left-2 bg-primary rounded p-1">
                          <Star className="w-3 h-3 text-primary-foreground" />
                        </div>
                      )}

                      {/* Actions */}
                      <div className="absolute inset-0 bg-charcoal/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        {!media.is_primary && onSetPrimaryMedia && (
                          <button
                            type="button"
                            onClick={() => onSetPrimaryMedia(media.id)}
                            className="w-7 h-7 bg-primary rounded-full flex items-center justify-center text-primary-foreground hover:bg-primary/90"
                            title="הגדר כתמונה ראשית"
                          >
                            <Star className="w-3 h-3" />
                          </button>
                        )}
                        {onDeleteMedia && (
                          <button
                            type="button"
                            onClick={() => onDeleteMedia(media.id, media.url)}
                            className="w-7 h-7 bg-destructive rounded-full flex items-center justify-center text-destructive-foreground hover:bg-destructive/90"
                            title="מחק"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-lg">
              وصف المشروع / תיאור הפרויקט
            </Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="أضف وصفاً للمشروع... / הוסף תיאור לפרויקט..."
              className="resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button 
              type="submit" 
              variant="cta" 
              disabled={loading || (pendingFiles.length === 0 && !project)}
              className="flex-1"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin ml-2" />
                  جاري الحفظ... / שומר...
                </>
              ) : project ? (
                'שמור שינויים / حفظ التغييرات'
              ) : (
                `צור פרויקט / إنشاء مشروع ${pendingFiles.length > 0 ? `(${pendingFiles.length} קבצים)` : ''}`
              )}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              ביטול / إلغاء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
