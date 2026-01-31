import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// For client components that need direct access
export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ypwbottonxdjkvsaoxlr.supabase.co',
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlwd2JvdHRvbnhkamt2c2FveGxyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgzNzY4NDIsImV4cCI6MjA4Mzk1Mjg0Mn0.VFTRmGGSF8buiy5kT0gm-68vTlf1sv0vJTrbcLGh6x0'
)
