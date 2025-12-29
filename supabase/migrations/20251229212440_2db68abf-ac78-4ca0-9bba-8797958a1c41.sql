-- Allow first user to become admin if no admins exist
CREATE POLICY "First user can become admin"
ON public.user_roles
FOR INSERT
WITH CHECK (
  role = 'admin' AND
  auth.uid() = user_id AND
  NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin')
);