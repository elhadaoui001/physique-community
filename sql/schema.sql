-- ====================================================================
-- PostgreSQL Schema for physique-community (Neon Postgres)
-- Run this in your Neon SQL Editor or via database migrations
-- ====================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Table: posts
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  class_level VARCHAR(10) NOT NULL CHECK (class_level IN ('1AC', '2AC')),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  attachments JSONB NOT NULL DEFAULT '[]'::jsonb,
  pinned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indices for rapid querying and chronological feed display
CREATE INDEX IF NOT EXISTS idx_posts_class_level ON posts(class_level);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_posts_pinned_feed ON posts(class_level, pinned DESC, created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- 1. Public Read Policy: Any student or visitor can view posts
CREATE POLICY "Allow public read access"
  ON posts
  FOR SELECT
  USING (true);

-- 2. Admin Write Policy: Only authenticated teacher/admin can create posts
CREATE POLICY "Allow admin insert"
  ON posts
  FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.role() = 'admin' 
    OR (auth.jwt() ->> 'role') = 'admin'
    OR (auth.jwt() ->> 'email') LIKE '%@physique.ma'
  );

-- 3. Admin Update Policy: Only authenticated teacher/admin can update posts
CREATE POLICY "Allow admin update"
  ON posts
  FOR UPDATE
  TO authenticated
  USING (
    auth.role() = 'admin' 
    OR (auth.jwt() ->> 'role') = 'admin'
    OR (auth.jwt() ->> 'email') LIKE '%@physique.ma'
  )
  WITH CHECK (
    auth.role() = 'admin' 
    OR (auth.jwt() ->> 'role') = 'admin'
    OR (auth.jwt() ->> 'email') LIKE '%@physique.ma'
  );

-- 4. Admin Delete Policy: Only authenticated teacher/admin can delete posts
CREATE POLICY "Allow admin delete"
  ON posts
  FOR DELETE
  TO authenticated
  USING (
    auth.role() = 'admin' 
    OR (auth.jwt() ->> 'role') = 'admin'
    OR (auth.jwt() ->> 'email') LIKE '%@physique.ma'
  );