'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import api from '@/lib/axios'
import { Doctor } from '@/types'
import { Star, Stethoscope, Hospital, ArrowRight, ShieldCheck } from '@phosphor-icons/react/dist/ssr'

export default function FeaturedDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    api.get('/doctors?limit=6', { signal: controller.signal })
      .then(res => {
        setDoctors(res.data.doctors || [])
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
    return () => controller.abort()
  }, [])

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
              Featured Medical Practitioners
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400">
              Book consultations with top-rated clinical specialists and department heads.
            </p>
          </div>
          <Link
            href="/find-doctors"
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-xl text-sm font-semibold text-teal-600 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/50 border border-teal-200 dark:border-teal-900 transition-colors"
          >
            <span>View All Doctors</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-72 rounded-3xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse"
                aria-hidden
              />
            ))}
          </div>
        ) : doctors.length === 0 ? (
          <div className="text-center py-16 px-4 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
            <Stethoscope className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
              Physicians Currently Updating Schedules
            </h3>
            <p className="text-sm text-slate-500 mb-4">
              Explore our full directory to find available specialists.
            </p>
            <Link
              href="/find-doctors"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white font-medium text-sm"
            >
              Browse Directory
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map(doc => (
              <div
                key={doc._id}
                className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-elevated hover:border-teal-500/30 dark:hover:border-teal-500/30 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Doctor Profile Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative w-16 h-16 rounded-2xl bg-teal-500/10 dark:bg-teal-950 text-teal-600 dark:text-teal-400 flex items-center justify-center overflow-hidden shrink-0 border border-teal-500/20">
                      {doc.profileImage ? (
                        <Image
                          src={doc.profileImage}
                          alt={doc.doctorName}
                          width={64}
                          height={64}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Stethoscope className="w-8 h-8" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 mb-1">
                        <h3 className="font-bold text-slate-900 dark:text-white text-base truncate">
                          {doc.doctorName}
                        </h3>
                        <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                      </div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/60 truncate max-w-full">
                        {doc.specialization}
                      </span>
                    </div>
                  </div>

                  {/* Hospital & Credentials */}
                  <div className="space-y-2 mb-6 text-xs text-slate-600 dark:text-slate-400">
                    <div className="flex items-center gap-2 truncate">
                      <Hospital className="w-4 h-4 text-slate-400 shrink-0" />
                      <span className="truncate">{doc.hospitalName || 'Affiliated Clinical Center'}</span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-medium">{doc.experience} years clinical practice</span>
                      <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold">
                        <Star className="w-3.5 h-3.5" />
                        <span>{doc.averageRating ? doc.averageRating.toFixed(1) : '5.0'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Fee & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-medium">
                      Consultation
                    </span>
                    <span className="text-xl font-bold text-slate-900 dark:text-white">
                      ৳{doc.consultationFee}
                    </span>
                  </div>
                  <Link
                    href={`/doctors/${doc._id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm shadow-teal-600/20 active:scale-[0.98] transition-all"
                  >
                    <span>Book Visit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
