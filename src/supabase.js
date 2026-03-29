import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vvcwmqrfjkpafdrhhlik.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ2Y3dtcXJmamtwYWZkcmhobGlrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2NTkxMDIsImV4cCI6MjA5MDIzNTEwMn0.D8jb4Ivh9XWvN21qFcS0A8_UksF40dmJJ-e43nT0a7A'

export const supabase = createClient(supabaseUrl, supabaseKey)