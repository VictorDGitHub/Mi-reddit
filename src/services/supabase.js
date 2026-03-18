import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'

// ── Tus credenciales de Supabase ──────────────────────────────
// Las encuentras en: supabase.com → tu proyecto → Settings → API
const SUPABASE_URL = 'https://tmdrsedrmxwphiriczjd.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRtZHJzZWRybXh3cGhpcmljempkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM3MDU2NDAsImV4cCI6MjA4OTI4MTY0MH0.cKBe2W-lzkaqklE1jjIpz0xgOiSkCJGcNMzgzo70X7M'  
// ─────────────────────────────────────────────────────────────

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
