'use client'

import Link from 'next/link'
import { Heartbeat, Brain, Bone, Eye, Tooth, Baby, FirstAid, Stethoscope, ArrowRight } from '@phosphor-icons/react/dist/ssr'

const specs = [
  { name: 'Cardiology', count: 'Heart specialists', icon: Heartbeat, desc: 'Heart & cardiovascular care' },
  { name: 'Neurology', count: 'Brain & nerve care', icon: Brain, desc: 'Neurological disorders & treatment' },
  { name: 'Orthopedics', count: 'Bone & joint care', icon: Bone, desc: 'Joints, bones & injury recovery' },
  { name: 'Ophthalmology', count: 'Eye specialists', icon: Eye, desc: 'Vision & ocular health' },
  { name: 'Dentistry', count: 'Dental care', icon: Tooth, desc: 'Oral health & dental surgery' },
  { name: 'Pediatrics', count: 'Child specialists', icon: Baby, desc: 'Infant, child & adolescent health' },
  { name: 'General Medicine', count: 'Primary care', icon: Stethoscope, desc: 'Diagnosis & preventive medicine' },
  { name: 'Oncology', count: 'Cancer care', icon: FirstAid, desc: 'Cancer diagnosis & treatment' },
]

export default function Specializations() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
            Browse by Medical Specialty
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Consult with top-rated medical practitioners across specialized healthcare disciplines.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {specs.map((s) => {
            const Icon = s.icon
            return (
              <Link
                key={s.name}
                href={`/find-doctors?specialization=${encodeURIComponent(s.name)}`}
                className="group relative p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 hover:border-teal-500/40 dark:hover:border-teal-500/40 hover:bg-white dark:hover:bg-slate-900 shadow-sm hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {s.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                    {s.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-200/50 dark:border-slate-800 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="text-teal-600 dark:text-teal-400 font-semibold">{s.count}</span>
                  <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
