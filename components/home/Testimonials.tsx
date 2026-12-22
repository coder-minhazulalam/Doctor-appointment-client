'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { Star, Quotes, CheckCircle } from '@phosphor-icons/react/dist/ssr'

const STATIC_TESTIMONIALS = [
  {
    name: 'Dr. Arif Hossain',
    role: 'Cardiologist, Square Hospital, Dhaka',
    text: 'MediCare Connect sorted my clinic schedule and dropped missed appointments by about 40 percent in the first month. Everything is in one place now.',
    rating: 5,
    tag: 'Verified Practitioner',
  },
  {
    name: 'Nusrat Jahan',
    role: 'Patient, Chittagong',
    text: 'Booked a child specialist in under five minutes. The doctor was thorough and the prescription was on my dashboard before I left the room.',
    rating: 5,
    tag: 'Verified Patient',
  },
  {
    name: 'Dr. Shakil Ahmed',
    role: 'Neurologist, BIRDEM, Dhaka',
    text: 'Patient records transfer cleanly and payments settle the same day. Makes running a busy practice a lot less stressful.',
    rating: 5,
    tag: 'Verified Practitioner',
  },
]

type Testimonial = { name: string; role: string; text: string; rating: number; tag: string }

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(STATIC_TESTIMONIALS)

  useEffect(() => {
    api.get('/reviews/latest').then(r => {
      const live: Testimonial[] = (r.data || []).map((rev: any) => ({
        name: (rev.patientEmail || 'Verified Patient').split('@')[0].replace(/[._]/g, ' '),
        role: 'Verified Patient Review',
        text: rev.reviewText,
        rating: rev.rating,
        tag: 'Verified Patient',
      }))
      if (live.length > 0) setTestimonials(live)
    }).catch(() => { /* keep static testimonials when API is unreachable */ })
  }, [])
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
            What Patients and Clinicians Say
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Feedback from patients and practitioners who use the platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-8 rounded-3xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4" />
                    ))}
                  </div>
                  <Quotes className="w-6 h-6 text-teal-600/30 dark:text-teal-400/30" />
                </div>

                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-6 font-medium">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.role}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60 px-2 py-1 rounded-full border border-teal-200/60 dark:border-teal-800/60">
                  <CheckCircle className="w-3 h-3 text-teal-600 dark:text-teal-400" />
                  <span>{t.tag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
