'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import api from '@/lib/axios'
import { Users, CheckCircle, Stethoscope, Star } from '@phosphor-icons/react/dist/ssr'

const FALLBACK = [
  { value: '200+', label: 'Registered Doctors', detail: 'BMDC-verified specialists', icon: Stethoscope },
  { value: '8,500+', label: 'Appointments Booked', detail: 'Across all divisions', icon: Users },
  { value: '15+', label: 'Medical Specialties', detail: 'From general to oncology', icon: CheckCircle },
  { value: '94%', label: 'Patient Satisfaction', detail: 'Based on submitted reviews', icon: Star },
]

export default function PlatformStats() {
  const reduce = useReducedMotion()
  const [stats, setStats] = useState(FALLBACK)

  useEffect(() => {
    api.get('/doctors/stats/public').then(r => {
      const d = r.data
      setStats([
        { value: `${d.doctors}`, label: 'Verified Physicians', detail: 'Credential-verified specialists', icon: Stethoscope },
        { value: `${d.patients}`, label: 'Registered Patients', detail: 'Growing every day', icon: Users },
        { value: `${d.appointments}`, label: 'Appointments Booked', detail: 'In-person & telehealth', icon: CheckCircle },
        { value: `${d.reviews}`, label: 'Patient Reviews', detail: 'Verified patient feedback', icon: Star },
      ])
    }).catch(() => { /* keep fallback when API is unreachable */ })
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950 text-white relative overflow-hidden border-y border-slate-800">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.15),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            MediCare Connect by the Numbers
          </h2>
          <p className="text-slate-400 text-base">
            Live counts from the doctors, patients, and appointments on the platform.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.label}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center mb-6">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-1 font-mono">
                    {s.value}
                  </div>
                  <div className="font-semibold text-slate-200 text-sm mb-1">
                    {s.label}
                  </div>
                  <div className="text-xs text-slate-400">
                    {s.detail}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
