'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import api from '@/lib/axios'
import toast from 'react-hot-toast'
import useAuth from '@/hooks/useAuth'
import { Heartbeat, ShieldCheck, ArrowRight, CheckCircle } from '@phosphor-icons/react/dist/ssr'
import GoogleSignInButton from '@/components/auth/GoogleSignInButton'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: '', email: '', password: '', photo: '', role: 'patient', specialization: '', hospitalName: '' })
  const [loading, setLoading] = useState(false)
  const { user, loading: authLoading } = useAuth()

  useEffect(() => {
    if (!authLoading && user) {
      const map: Record<string, string> = { admin: '/dashboard/admin', doctor: '/dashboard/doctor', patient: '/dashboard/patient' }
      router.replace(map[user.role] ?? '/')
    }
  }, [user, authLoading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const pwRe = /^(?=.*[0-9])(?=.*[!@#$%^&*])/
    if (form.password.length < 6 || !pwRe.test(form.password)) {
      return toast.error('Password needs 6+ characters, one number, and one special character.')
    }
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', form)
      toast.success('Account created. Welcome to MediCare Connect.')
      const dest: Record<string, string> = { admin: '/dashboard/admin', doctor: '/dashboard/doctor', patient: '/dashboard/patient' }
      router.push(dest[data.role] ?? '/dashboard/patient')
      router.refresh()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Left: Visual Brand Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-900 via-teal-950 to-slate-950 relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-500 text-slate-950 flex items-center justify-center">
              <Heartbeat className="w-5 h-5" />
            </div>
            <span className="font-bold text-xl text-white tracking-tight">
              MediCare<span className="text-teal-400">Connect</span>
            </span>
          </Link>
        </div>

        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white leading-tight mb-4">
            Book a verified doctor in minutes.
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed mb-8">
            Create a free patient account to find specialists, manage your appointments, and get digital prescriptions.
          </p>

          <div className="space-y-4">
            {[
              'BMDC-registered doctors across Bangladesh',
              'Appointments, payments, and prescriptions in one place',
              'Digital prescriptions straight to your dashboard',
              'Book at any time, from anywhere in the country',
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle className="w-4 h-4 text-teal-400 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-teal-400" />
          <span className="text-xs text-slate-400">Your data stays private and secure.</span>
        </div>
      </div>

      {/* Right: Registration Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile brand */}
          <div className="lg:hidden mb-8">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                <Heartbeat className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">
                MediCare<span className="text-teal-600">Connect</span>
              </span>
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-1.5 tracking-tight">
              Create your account
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Free to join. No credit card required to register.
            </p>
          </div>

          {/* Role selector */}
          <div className="flex rounded-xl border border-slate-300 dark:border-slate-700 overflow-hidden mb-6">
            {(['patient', 'doctor'] as const).map(r => (
              <button
                key={r}
                type="button"
                onClick={() => setForm(f => ({ ...f, role: r }))}
                className={`flex-1 py-2.5 text-sm font-semibold capitalize transition-all ${
                  form.role === r
                    ? 'bg-teal-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {r === 'patient' ? 'Patient' : 'Doctor'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="reg-name" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                required
                autoComplete="name"
                value={form.name}
                onChange={set('name')}
                placeholder="e.g. Fatima Begum or Dr. Rahim Chowdhury"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={set('email')}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={form.password}
                onChange={set('password')}
                placeholder="Create a strong password"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
              />
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1.5 pl-1">
                Minimum 6 characters, including at least one number and one special character.
              </p>
            </div>

            <div>
              <label htmlFor="reg-photo" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Profile Photo URL{' '}
                <span className="font-normal text-slate-400">(optional)</span>
              </label>
              <input
                id="reg-photo"
                type="url"
                autoComplete="off"
                value={form.photo}
                onChange={set('photo')}
                placeholder="https://example.com/photo.jpg"
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
              />
            </div>

            {form.role === 'doctor' && (
              <>
                <div>
                  <label htmlFor="reg-specialization" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Specialization
                  </label>
                  <input
                    id="reg-specialization"
                    type="text"
                    required
                    value={form.specialization}
                    onChange={set('specialization')}
                    placeholder="e.g. Cardiology, General Practice"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="reg-hospital" className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                    Hospital / Clinic Name
                  </label>
                  <input
                    id="reg-hospital"
                    type="text"
                    value={form.hospitalName}
                    onChange={set('hospitalName')}
                    placeholder="e.g. Square Hospital, Dhaka"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
                  />
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-md shadow-teal-600/20 active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Google Sign Up */}
          <div className="mt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              <span className="text-xs text-slate-400">or sign up with</span>
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            </div>
            <GoogleSignInButton />
          </div>

          <p className="text-center mt-6 text-sm text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link href="/auth/login" className="font-semibold text-teal-600 dark:text-teal-400 hover:underline">
              Sign in here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
