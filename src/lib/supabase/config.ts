/**
 * Public Supabase config.
 * The anon key is safe to expose in the browser — RLS protects your data.
 * Override via env only if your host allows it.
 */
export const SUPABASE_URL =
  process.env.SB_URL ||
  process.env.NEXT_PUBLIC_SB_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  'https://dpnsbidewiorkawjocox.supabase.co';

export const SUPABASE_ANON_KEY =
  process.env.SB_ANON_KEY ||
  process.env.NEXT_PUBLIC_SB_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRwbnNiaWRld2lvcmthd2pvY294Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc1Njc0MDIsImV4cCI6MjExMzE0MzQwMn0.S-p43e43xGp6XEYwoxkqNzJpu2xIyxn6DG1LlyCi3VY';
