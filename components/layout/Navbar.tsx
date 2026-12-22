'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useTheme } from '@/components/providers/ThemeProvider'
import useAuth from '@/hooks/useAuth'
import api from '@/lib/axios'
import toast from 'react-hot-toast'
import { Heartbeat, Sun, Moon, User, SignOut, List } from '@phosphor-icons/react/dist/ssr'

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const { user, loading, setUser } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout')
      setUser(null)
      toast.success('Signed out successfully')
      router.push('/auth/login')
    } catch {
      toast.error('Sign out failed')
    }
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/find-doctors', label: 'Find Doctors' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
  ]

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 -ml-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden transition-colors"
            aria-label="Toggle navigation menu"
          >
            <List className="w-5 h-5" />
          </button>

          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-teal-600 dark:bg-teal-500 text-white flex items-center justify-center shadow-sm shadow-teal-500/20 group-hover:scale-105 transition-transform duration-200">
              <Heartbeat className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white leading-none">
                MediCare<span className="text-teal-600 dark:text-teal-400">Connect</span>
              </span>
              <span className="hidden sm:block text-[10px] font-medium text-slate-400 dark:text-slate-400 tracking-wider uppercase">
                Clinical Network
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-slate-800/60'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            24/7 Care Line Active
          </div>

          <button
            type="button"
            onClick={toggle}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={theme === 'medicare' ? 'Switch to dark theme' : 'Switch to light theme'}
            title={theme === 'medicare' ? 'Switch to dark theme' : 'Switch to light theme'}
          >
            {theme === 'medicare' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          {loading ? (
            <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ) : user ? (
            <div className="dropdown dropdown-end">
              <button
                tabIndex={0}
                className="flex items-center gap-2 p-1 pl-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="User account menu"
              >
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 hidden sm:inline-block max-w-[100px] truncate">
                  {user.name}
                </span>
                <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center font-semibold overflow-hidden ring-2 ring-teal-500/20">
                  {user.photo ? (
                    <Image
                      src={user.photo}
                      alt={user.name}
                      width={32}
                      height={32}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-xs">{user.name?.[0]?.toUpperCase() || 'U'}</span>
                  )}
                </div>
              </button>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content mt-2 z-50 p-2 shadow-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl w-56 space-y-1"
              >
                <li className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white truncate">{user.name}</p>
                  <p className="text-xs text-slate-400 capitalize">{user.role || 'patient'}</p>
                </li>
                <li>
                  <Link href={`/dashboard/${user.role || 'patient'}`} className="rounded-lg py-2">
                    Dashboard Overview
                  </Link>
                </li>
                {user.role === 'doctor' && (
                  <li>
                    <Link href="/dashboard/doctor/profile" className="rounded-lg py-2">
                      Doctor Profile
                    </Link>
                  </li>
                )}
                <li>
                  <button onClick={handleLogout} className="rounded-lg py-2 text-rose-600 dark:text-rose-400 flex items-center gap-2">
                    <SignOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/auth/login"
                className="hidden sm:inline-block px-3.5 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/auth/register"
                className="hidden min-[420px]:inline-block px-4 py-1.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-lg shadow-sm shadow-teal-600/20 active:scale-[0.98] transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 h-full w-full bg-slate-950/30 backdrop-blur-[2px]"
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-[2rem] border border-white/60 bg-white/75 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-20px_60px_-25px_rgba(15,23,42,0.45)] backdrop-blur-2xl dark:border-slate-700/60 dark:bg-slate-900/80">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300/80 dark:bg-slate-600" />
            <nav className="space-y-1">
              {navLinks.map(link => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex min-h-12 items-center rounded-xl px-3 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-teal-50/90 text-teal-800 dark:bg-teal-950/70 dark:text-teal-200'
                        : 'text-slate-700 hover:bg-white/70 dark:text-slate-200 dark:hover:bg-slate-800/70'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
            {!user && (
              <div className="mt-3 flex gap-2 border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
                <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)} className="flex min-h-11 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white/70 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200">Sign In</Link>
                <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)} className="flex min-h-11 flex-1 items-center justify-center rounded-xl bg-teal-700 text-sm font-semibold text-white shadow-sm shadow-teal-700/20">Register</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
