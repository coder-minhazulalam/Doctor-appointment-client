'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { CalendarCheck, Star, ShieldCheck, Clock, ArrowRight, Stethoscope } from '@phosphor-icons/react/dist/ssr'

export default function Banner() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:py-20 bg-gradient-to-b from-teal-50/40 via-white to-slate-50/50 dark:from-slate-950 dark:via-slate-900/60 dark:to-slate-950">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-teal-500/10 dark:bg-teal-400/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[75dvh]">
          {/* Left column */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
              Precision Healthcare,{' '}
              <span className="text-teal-600 dark:text-teal-400">
                Scheduled in Seconds.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
              Book verified doctors, manage appointments, and get prescriptions in one place.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/find-doctors"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-lg shadow-teal-600/25 active:scale-[0.98] transition-all"
              >
                <span>Find a Doctor</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold border border-slate-200 dark:border-slate-700 active:scale-[0.98] transition-all"
              >
                <span>How It Works</span>
              </Link>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            {/* Main Interactive Card */}
            <div className="relative rounded-3xl p-6 sm:p-8 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-2xl shadow-teal-900/10 dark:shadow-black/40">
              <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                    <Stethoscope className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white text-base">
                      Dr. Fahmida Rahman
                    </h3>
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-medium">
                      Senior Cardiologist, Dhaka
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-xs font-semibold">
                  <Star className="w-3.5 h-3.5" />
                  <span>4.8</span>
                </div>
              </div>

              {/* Slot picker preview */}
              <div className="py-5 space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  <span>Available Consultations</span>
                  <span className="text-teal-600 dark:text-teal-400">Today</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {['09:30 AM', '11:00 AM', '02:15 PM'].map((slot, idx) => (
                    <div
                      key={slot}
                      className={`p-2.5 rounded-xl text-center text-xs font-semibold transition-all ${
                        idx === 0
                          ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/30 ring-2 ring-teal-500/30'
                          : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60'
                      }`}
                    >
                      {slot}
                    </div>
                  ))}
                </div>
              </div>

              {/* Fast feature metrics */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-4 text-xs">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>BMDC Registered</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                  <span>Avg. Wait 4 mins</span>
                </div>
              </div>
            </div>

            {/* Floating verification badge */}
            <div className="absolute -bottom-5 -left-4 sm:-left-6 p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Instant Booking</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">Direct confirmation</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
