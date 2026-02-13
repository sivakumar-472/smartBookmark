'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSupabaseClient, useUser } from '@supabase/auth-helpers-react'
import Header from '@/components/Header'

export default function SignInPage() {
  const router = useRouter()
  const supabase = useSupabaseClient()
  const user = useUser()

  useEffect(() => {
    if (user) {
      router.push('/')
    }
  }, [user, router])

  const handleGoogleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
        <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full">
          <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
          <p className="text-gray-600 mb-6 text-center">
            Sign in with Google to access your private bookmarks
          </p>
          <button
            onClick={handleGoogleSignIn}
            className="w-full bg-blue-500 text-white font-bold py-3 px-4 rounded hover:bg-blue-600 transition"
          >
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  )
}