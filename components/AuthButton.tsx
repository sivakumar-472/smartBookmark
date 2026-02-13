'use client'

import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react'

export default function AuthButton() {
  const supabase = useSupabaseClient()
  const user = useUser()

  const handleGoogleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    })
  }

  const handleSignOut = async () => {
    // Full complete sign out that clears 100% of session state
    await supabase.auth.signOut({
      scope: 'global'
    })
    // Hard redirect to guarantee all old client state is destroyed
    window.location.href = '/sign-in'
  }

  if (user) {
    return (
      <button
        onClick={handleSignOut}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
      >
        Sign Out
      </button>
    )
  }

  return (
    <button
      onClick={handleGoogleSignIn}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
    >
      Sign in with Google
    </button>
  )
}