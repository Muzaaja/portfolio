-- 001_init.sql — Supabase Schema & RLS for Muhammad Zaidan Rahman Portfolio

-- 1. Live Guestbook Comments
CREATE TABLE IF NOT EXISTS public.guestbook_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name VARCHAR(60) NOT NULL,
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 2 AND 500),
  avatar_url TEXT,
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guestbook_created_at
  ON public.guestbook_comments (is_pinned DESC, created_at DESC);

-- 2. Contact Form Inquiries
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name VARCHAR(80) NOT NULL,
  sender_email VARCHAR(120) NOT NULL,
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 5 AND 2000),
  status VARCHAR(20) NOT NULL DEFAULT 'unread',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Row Level Security (RLS)
ALTER TABLE public.guestbook_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public can ONLY read guestbook comments; all mutations go through validated Next.js Server Actions
DROP POLICY IF EXISTS "Public read guestbook" ON public.guestbook_comments;
CREATE POLICY "Public read guestbook"
  ON public.guestbook_comments FOR SELECT
  USING (true);

-- 4. Supabase Storage Bucket for Guestbook Avatars (<= 2MB, JPG/PNG/WebP)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'guestbook-avatars',
  'guestbook-avatars',
  true,
  2097152,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public read guestbook avatars" ON storage.objects;
CREATE POLICY "Public read guestbook avatars"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'guestbook-avatars');
