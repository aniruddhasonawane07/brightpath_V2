-- ============================================
-- BRIGHT PATH RLS FIX — CLEAN SLATE VERSION
-- Run this in Supabase SQL Editor
-- ============================================

-- ── FIX inquiries ────────────────────────────
DROP POLICY IF EXISTS "Allow public insert" ON inquiries;
DROP POLICY IF EXISTS "Allow admin read" ON inquiries;
DROP POLICY IF EXISTS "anon_insert_inquiries" ON inquiries;
DROP POLICY IF EXISTS "auth_select_inquiries" ON inquiries;
DROP POLICY IF EXISTS "auth_delete_inquiries" ON inquiries;

ALTER TABLE inquiries DISABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_insert_inquiries" ON inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "auth_select_inquiries" ON inquiries
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "auth_delete_inquiries" ON inquiries
  FOR DELETE TO authenticated USING (true);

-- ── FIX path_finder_submissions ──────────────
DROP POLICY IF EXISTS "Allow public insert" ON path_finder_submissions;
DROP POLICY IF EXISTS "Allow admin read" ON path_finder_submissions;
DROP POLICY IF EXISTS "anon_insert_pf" ON path_finder_submissions;
DROP POLICY IF EXISTS "auth_select_pf" ON path_finder_submissions;
DROP POLICY IF EXISTS "auth_delete_pf" ON path_finder_submissions;

ALTER TABLE path_finder_submissions DISABLE ROW LEVEL SECURITY;
ALTER TABLE path_finder_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_insert_pf" ON path_finder_submissions
  FOR INSERT WITH CHECK (true);

CREATE POLICY "auth_select_pf" ON path_finder_submissions
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "auth_delete_pf" ON path_finder_submissions
  FOR DELETE TO authenticated USING (true);

-- ── FIX testimonials ─────────────────────────
DROP POLICY IF EXISTS "Allow public read" ON testimonials;
DROP POLICY IF EXISTS "Allow admin all" ON testimonials;
DROP POLICY IF EXISTS "anon_select_testimonials" ON testimonials;
DROP POLICY IF EXISTS "auth_all_testimonials" ON testimonials;

ALTER TABLE testimonials DISABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "anon_select_testimonials" ON testimonials
  FOR SELECT USING (is_active = true);

CREATE POLICY "auth_all_testimonials" ON testimonials
  FOR ALL TO authenticated USING (true);

-- ── Done ─────────────────────────────────────
SELECT 'All RLS policies fixed!' AS result;
