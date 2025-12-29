import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

export interface ProjectMedia {
  id: string;
  project_id: string;
  media_type: 'image' | 'video';
  url: string;
  display_order: number;
  is_primary: boolean;
}

export interface Project {
  id: string;
  title_he: string;
  title_ar: string;
  description_he: string | null;
  description_ar: string | null;
  category_he: string;
  category_ar: string;
  is_featured: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
  media?: ProjectMedia[];
}

export interface ProjectFormData {
  title_he?: string;
  title_ar?: string;
  description_he?: string;
  description_ar?: string;
  category_he?: string;
  category_ar?: string;
  is_featured?: boolean;
}

export interface SimpleProjectData {
  description: string;
}

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data: projectsData, error: projectsError } = await supabase
        .from('projects')
        .select('*')
        .order('is_featured', { ascending: false })
        .order('display_order', { ascending: true });

      if (projectsError) throw projectsError;

      // Fetch media for all projects
      const { data: mediaData, error: mediaError } = await supabase
        .from('project_media')
        .select('*')
        .order('display_order', { ascending: true });

      if (mediaError) throw mediaError;

      // Combine projects with their media
      const projectsWithMedia = (projectsData || []).map((project) => ({
        ...project,
        media: (mediaData || [])
          .filter((m) => m.project_id === project.id)
          .map((m) => ({
            ...m,
            media_type: m.media_type as 'image' | 'video',
          })),
      }));

      setProjects(projectsWithMedia as Project[]);
      setError(null);
    } catch (err) {
      console.error('Error fetching projects:', err);
      setError('Failed to fetch projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const createProject = async (formData: ProjectFormData) => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .insert({
          title_he: formData.title_he || '',
          title_ar: formData.title_ar || '',
          description_he: formData.description_he || null,
          description_ar: formData.description_ar || null,
          category_he: formData.category_he || '',
          category_ar: formData.category_ar || '',
          is_featured: formData.is_featured || false,
        })
        .select()
        .single();

      if (error) throw error;
      await fetchProjects();
      return { data, error: null };
    } catch (err) {
      console.error('Error creating project:', err);
      return { data: null, error: err };
    }
  };

  const createProjectWithMedia = async (description: string, files: File[]) => {
    try {
      // Create the project first
      const { data: project, error: projectError } = await supabase
        .from('projects')
        .insert({
          title_he: '',
          title_ar: '',
          description_he: description,
          description_ar: description,
          category_he: '',
          category_ar: '',
          is_featured: false,
        })
        .select()
        .single();

      if (projectError) throw projectError;

      // Upload all files
      for (const file of files) {
        const fileExt = file.name.split('.').pop();
        const fileName = `${project.id}/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
        const mediaType = file.type.startsWith('video/') ? 'video' : 'image';

        const { error: uploadError } = await supabase.storage
          .from('project-media')
          .upload(fileName, file);

        if (uploadError) {
          console.error('Error uploading file:', uploadError);
          continue;
        }

        const { data: publicUrl } = supabase.storage
          .from('project-media')
          .getPublicUrl(fileName);

        await supabase.from('project_media').insert({
          project_id: project.id,
          media_type: mediaType,
          url: publicUrl.publicUrl,
          is_primary: files.indexOf(file) === 0, // First file is primary
        });
      }

      await fetchProjects();
      return { data: project, error: null };
    } catch (err) {
      console.error('Error creating project with media:', err);
      return { data: null, error: err };
    }
  };

  const updateProject = async (id: string, formData: ProjectFormData) => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .update({
          title_he: formData.title_he,
          title_ar: formData.title_ar,
          description_he: formData.description_he || null,
          description_ar: formData.description_ar || null,
          category_he: formData.category_he,
          category_ar: formData.category_ar,
          is_featured: formData.is_featured,
        })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      await fetchProjects();
      return { data, error: null };
    } catch (err) {
      console.error('Error updating project:', err);
      return { data: null, error: err };
    }
  };

  const deleteProject = async (id: string) => {
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);

      if (error) throw error;
      await fetchProjects();
      return { error: null };
    } catch (err) {
      console.error('Error deleting project:', err);
      return { error: err };
    }
  };

  const uploadMedia = async (
    projectId: string,
    file: File,
    mediaType: 'image' | 'video'
  ) => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${projectId}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('project-media')
        .upload(fileName, file);

      if (uploadError) throw uploadError;

      const { data: publicUrl } = supabase.storage
        .from('project-media')
        .getPublicUrl(fileName);

      const { error: dbError } = await supabase.from('project_media').insert({
        project_id: projectId,
        media_type: mediaType,
        url: publicUrl.publicUrl,
        is_primary: false,
      });

      if (dbError) throw dbError;
      await fetchProjects();
      return { error: null };
    } catch (err) {
      console.error('Error uploading media:', err);
      return { error: err };
    }
  };

  const deleteMedia = async (mediaId: string, url: string) => {
    try {
      // Extract file path from URL
      const urlParts = url.split('/project-media/');
      if (urlParts.length > 1) {
        const filePath = urlParts[1];
        await supabase.storage.from('project-media').remove([filePath]);
      }

      const { error } = await supabase
        .from('project_media')
        .delete()
        .eq('id', mediaId);

      if (error) throw error;
      await fetchProjects();
      return { error: null };
    } catch (err) {
      console.error('Error deleting media:', err);
      return { error: err };
    }
  };

  const setPrimaryMedia = async (projectId: string, mediaId: string) => {
    try {
      // Remove primary from all media of this project
      await supabase
        .from('project_media')
        .update({ is_primary: false })
        .eq('project_id', projectId);

      // Set new primary
      const { error } = await supabase
        .from('project_media')
        .update({ is_primary: true })
        .eq('id', mediaId);

      if (error) throw error;
      await fetchProjects();
      return { error: null };
    } catch (err) {
      console.error('Error setting primary media:', err);
      return { error: err };
    }
  };

  return {
    projects,
    loading,
    error,
    fetchProjects,
    createProject,
    createProjectWithMedia,
    updateProject,
    deleteProject,
    uploadMedia,
    deleteMedia,
    setPrimaryMedia,
  };
};
