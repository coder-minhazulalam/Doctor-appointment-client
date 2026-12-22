'use client'

import { ShieldCheck, Hospital, Heartbeat, CheckCircle } from '@phosphor-icons/react/dist/ssr'

const partners = [
  { name: 'Square Hospital Dhaka', icon: Hospital },
  { name: 'United Hospital Limited', icon: Heartbeat },
  { name: 'Popular Medical Centre', icon: ShieldCheck },
  { name: 'BIRDEM General Hospital', icon: CheckCircle },
]

export default function TrustBar() {
  return (
    <section className="py-8 border-y border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Connected with clinics and care networks
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 items-center w-full md:w-auto">
            {partners.map((partner, idx) => {
              const Icon = partner.icon
              return (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium tracking-tight whitespace-normal sm:whitespace-nowrap">
                    {partner.name}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
