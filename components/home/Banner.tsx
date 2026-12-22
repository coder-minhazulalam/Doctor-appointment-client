'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'
import { CalendarCheck, Star, ShieldCheck, Clock, ArrowRight, Stethoscope, MagnifyingGlass, MapPin } from '@phosphor-icons/react/dist/ssr'

export default function Banner() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden border-b border-slate-200/70 bg-[#f7fbfb] pt-10 pb-16 dark:border-slate-800 dark:bg-slate-950 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              <span className="h-px w-8 bg-teal-500" />
              Care that fits your day
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
              Find the right doctor.{' '}<span className="text-teal-600 dark:text-teal-400">Book with confidence.</span>
            </h1>

            {/* Subtext */}
            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-8">
              A calmer way to book verified care, keep your appointments organised, and stay close to your treatment plan.
            </p>

            <form action="/find-doctors" className="mt-2 flex max-w-2xl flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_16px_45px_-25px_rgba(15,118,110,0.45)] dark:border-slate-800 dark:bg-slate-900 sm:flex-row">
              <label className="flex min-h-12 flex-1 items-center gap-3 rounded-xl px-3 text-slate-500 dark:text-slate-400">
                <MagnifyingGlass className="h-5 w-5 shrink-0 text-teal-600" />
                <span className="sr-only">Search doctors</span>
                <input name="search" placeholder="Search by doctor or specialty" className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" />
              </label>
              <label className="flex min-h-12 items-center gap-2 border-t border-slate-100 px-3 text-sm text-slate-500 dark:border-slate-800 sm:border-l sm:border-t-0">
                <MapPin className="h-4 w-4 text-teal-600" />
                <span className="sr-only">Location</span>
                <select name="location" defaultValue="Dhaka" className="bg-transparent text-sm font-medium text-slate-700 outline-none dark:text-slate-200">
                  <option>Dhaka</option><option>Chattogram</option><option>Sylhet</option>
                </select>
              </label>
              <button type="submit" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-teal-800">
                Search <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-emerald-600" /> Verified clinicians</span>
              <span className="inline-flex items-center gap-1.5"><CalendarCheck className="h-4 w-4 text-teal-600" /> Clear appointment times</span>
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
            <div className="relative rounded-[2rem] border border-slate-200 bg-white p-5 shadow-[0_24px_70px_-35px_rgba(15,23,42,0.4)] dark:border-slate-800 dark:bg-slate-900 sm:p-7">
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
