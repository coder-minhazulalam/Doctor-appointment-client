'use client'

import Link from 'next/link'
import { ArrowRight, ShieldCheck, Clock } from '@phosphor-icons/react/dist/ssr'

export default function CtaBanner() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/60 dark:bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl p-8 sm:p-12 lg:p-16 bg-gradient-to-br from-teal-900 via-teal-950 to-slate-950 text-white overflow-hidden shadow-2xl border border-teal-800/40">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4 leading-tight">
              Book your next visit today.
            </h2>

            <p className="text-slate-300 text-base leading-relaxed mb-8">
              Search verified doctors, pick a time, and pay securely. No waiting rooms, no hidden fees.
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Link
                href="/find-doctors"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold shadow-lg shadow-teal-500/20 active:scale-[0.98] transition-all"
              >
                <span>Find a Doctor Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/auth/register"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold border border-white/15 active:scale-[0.98] transition-all"
              >
                <span>Create Patient Account</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-400" />
                <span>BMDC Registered Doctors</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-400" />
                <span>Book Any Time of Day</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
