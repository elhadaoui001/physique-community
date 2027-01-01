-- ====================================================================
-- PostgreSQL Schema for physique-community (Neon Postgres)
-- ====================================================================

-- Table: posts
DROP TABLE IF EXISTS public.posts;

CREATE TABLE public.posts (
  id TEXT PRIMARY KEY,
  class_level TEXT NOT NULL CHECK (class_level IN ('1AC', '2AC')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  attachments JSONB DEFAULT '[]'::jsonb,
  pinned BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Indices for rapid querying and chronological feed display
CREATE INDEX IF NOT EXISTS idx_posts_class_level ON public.posts(class_level);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON public.posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_pinned_feed ON public.posts(class_level, pinned DESC, created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- 1. Public Read Policy
CREATE POLICY "Public read"
  ON public.posts
  FOR SELECT
  TO public
  USING (true);

-- 2. Public Write Policy (Protected via frontend password)
CREATE POLICY "Public write"
  ON public.posts
  FOR ALL
  TO public
  USING (true)
  WITH CHECK (true);

-- 3. Grants for Neon Data API roles
GRANT ALL ON TABLE public.posts TO anonymous, authenticated, public;

-- 4. Reload PostgREST schema cache
NOTIFY pgrst, 'reload schema';