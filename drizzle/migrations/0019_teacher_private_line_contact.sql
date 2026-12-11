ALTER TABLE public.teachers ADD COLUMN line_id text NOT NULL DEFAULT '';
COMMENT ON COLUMN public.teachers.contact IS 'Private contact phone, available only through passcode-validated admin access.';
COMMENT ON COLUMN public.teachers.line_id IS 'Private LINE ID, available only through passcode-validated admin access.';
REVOKE SELECT ON public.teachers FROM anon, authenticated;
GRANT SELECT (id, name, title, category, summary, experience, regions, photo_path, gallery_paths, is_published, created_at) ON public.teachers TO anon, authenticated;