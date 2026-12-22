'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import useAuth from '@/hooks/useAuth'
import api from '@/lib/axios'
import toast from 'react-hot-toast'
import { Heartbeat, CalendarCheck, Prescription, Clock, User, ShieldCheck, Users, Hospital, Stethoscope, SignOut, Star } from '@phosphor-icons/react/dist/ssr'

type NavLink = { href: string; label: string; icon: React.FC<{ className?: string }> }

const patientLinks: NavLink[] = [
  { href: '/dashboard/patient', label: 'Overview', icon: Heartbeat },
  { href: '/dashboard/patient/appointments', label: 'Appointments', icon: CalendarCheck },
  { href: '/dashboard/patient/payments', label: 'Payments', icon: ShieldCheck },
  { href: '/dashboard/patient/reviews', label: 'My Reviews', icon: Star },
]

const doctorLinks: NavLink[] = [
  { href: '/dashboard/doctor', label: 'Overview', icon: Heartbeat },
  { href: '/dashboard/doctor/appointments', label: 'Appointments', icon: CalendarCheck },
  { href: '/dashboard/doctor/prescriptions', label: 'Prescriptions', icon: Prescription },
  { href: '/dashboard/doctor/schedule', label: 'Availability', icon: Clock },
  { href: '/dashboard/doctor/profile', label: 'Clinic Profile', icon: Stethoscope },
]

const adminLinks: NavLink[] = [
  { href: '/dashboard/admin', label: 'Overview', icon: Heartbeat },
  { href: '/dashboard/admin/users', label: 'All Users', icon: Users },
  { href: '/dashboard/admin/doctors', label: 'Physicians', icon: Hospital },
  { href: '/dashboard/admin/appointments', label: 'Appointments', icon: CalendarCheck },
  { href: '/dashboard/admin/payments', label: 'Transactions', icon: ShieldCheck },
  { href: '/dashboard/admin/analytics', label: 'Analytics', icon: Star },
]


export default function DashboardSidebar() {
  const { user, setUser } = useAuth()
  const pathname = usePathname()
  const router = useRouter()

  const links = user?.role === 'admin' ? adminLinks : user?.role === 'doctor' ? doctorLinks : patientLinks

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout')
      setUser(null)
      toast.success('Signed out')
      router.push('/auth/login')
    } catch {
      toast.error('Sign out failed')
    }
  }

  const roleLabels: Record<string, string> = {
    admin: 'Admin Panel',
    doctor: 'Practice Portal',
    patient: 'Patient Portal',
  }

  return (
    <>
      {/* Mobile: horizontal scrollable pill nav */}
      <nav
        className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 overflow-x-auto"
        aria-label="Dashboard navigation"
      >
        <ul className="flex gap-2 p-3 min-w-max">
          {links.map(l => {
            const active = pathname === l.href
            const Icon = l.icon
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/20'
                      : 'text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {l.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Desktop: vertical sidebar */}
      <aside
        className="w-60 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800 min-h-full hidden md:flex flex-col"
        aria-label="Dashboard navigation"
      >
        {/* Role Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800">
          <Link href="/" className="flex items-center gap-2 mb-4 group">
            <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center">
              <Heartbeat className="w-4 h-4" />
            </div>
            <span className="font-bold text-sm text-slate-900 dark:text-white tracking-tight">
              MediCare<span className="text-teal-600 dark:text-teal-400">Connect</span>
            </span>
          </Link>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-1">
              {roleLabels[user?.role || 'patient']}
            </div>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center text-xs font-bold shrink-0">
                {user?.name?.[0]?.toUpperCase() || '?'}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {user?.name || 'Loading...'}
                </div>
                <div className="text-[10px] text-slate-400 capitalize">
                  {user?.role || ''}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-3 space-y-1">
          {links.map(l => {
            const active = pathname === l.href
            const Icon = l.icon
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/60 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-teal-600 dark:text-teal-400' : 'text-slate-400 dark:text-slate-500'}`} />
                {l.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Logout */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
          >
            <SignOut className="w-4 h-4 shrink-0" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  )
}
