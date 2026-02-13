'use client'

import { createClient } from '@/lib/supabase/client'
import { SessionContextProvider } from '@supabase/auth-helpers-react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [supabaseClient] = useState(() => createClient())
  const router = useRouter()

  // This fixes the stuck session after login bug
  useEffect(() => {
    const { data: { subscription } } = supabaseClient.auth.onAuthStateChange((event) => {
      
      // Automatically refresh the page state immediately after login
      if (event === 'SIGNED_IN') {
        router.refresh()
      }

      // Completely clear all state on logout
      if (event === 'SIGNED_OUT') {
        router.refresh()
      }

    })

    return () => subscription.unsubscribe()
  }, [supabaseClient, router])

  return (
    <SessionContextProvider 
      supabaseClient={supabaseClient}
      autoRefreshToken={true}
      persistSession={true}
    >
      {children}
    </SessionContextProvider>
  )
}