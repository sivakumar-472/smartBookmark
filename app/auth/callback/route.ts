import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // The "next" parameter is optional, defaults to "/"
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = await createClient()
    
    // Exchange the auth code for a session
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error) {
      // Success! Redirect to home page
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // If there's an error, redirect back to sign-in
  return NextResponse.redirect(`${origin}/sign-in?error=oauth_failed`)
}