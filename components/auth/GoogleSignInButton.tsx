'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/axios'
import toast from 'react-hot-toast'

declare global {
  interface Window { google?: any }
}

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ''

const dashboardByRole: Record<string, string> = {
  admin: '/dashboard/admin',
  doctor: '/dashboard/doctor',
  patient: '/dashboard/patient',
}

export default function GoogleSignInButton() {
  const router = useRouter()
  const btnRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return

    let cancelled = false

    const handleCredential = async (response: any) => {
      try {
        const { data } = await api.post('/auth/google-login', { idToken: response.credential })
        toast.success('Signed in with Google')
        router.push(dashboardByRole[data.role] || '/')
        router.refresh()
      } catch (err: any) {
        toast.error(err.response?.data?.message || 'Google sign-in failed')
      }
    }

    const init = () => {
      if (cancelled || !window.google || !btnRef.current) return
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: handleCredential,
      })
      window.google.accounts.id.renderButton(btnRef.current, {
        theme: 'outline',
        size: 'large',
        width: 320,
        text: 'continue_with',
      })
    }

    // The GSI script is shared between the login and register pages, so once
    // it is on the page we reuse it instead of injecting a second copy.
    if (window.google) {
      init()
    } else {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client?hl=en'
      script.async = true
      script.onload = init
      document.body.appendChild(script)
    }

    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!GOOGLE_CLIENT_ID) {
    return (
      <p className="text-center text-xs text-slate-400">
        Google sign-in activates when a client ID is configured.
      </p>
    )
  }

  return <div ref={btnRef} className="flex justify-center" />
}
