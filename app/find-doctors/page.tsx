'use client'

import { useEffect, useState, useCallback } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import api from '@/lib/axios'
import { Doctor } from '@/types'
import { MagnifyingGlass, GridFour, List, Stethoscope, Star, Hospital, ShieldCheck, ArrowRight, ArrowUpRight } from '@phosphor-icons/react/dist/ssr'

const SPECS = [
  'Cardiology', 'Neurology', 'Orthopedics', 'Ophthalmology',
  'Dentistry', 'Oncology', 'Pediatrics', 'General Medicine',
]

export default function FindDoctorsPage() {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [total, setTotal] = useState(0)
  const [pages, setPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [layout, setLayout] = useState<'card' | 'table'>('card')

  const search = searchParams.get('search') || ''
  const specialization = searchParams.get('specialization') || ''
  const sortBy = searchParams.get('sortBy') || 'name'
  const page = Number(searchParams.get('page') || 1)

  const updateParam = (key: string, val: string) => {
    const p = new URLSearchParams(searchParams.toString())
    val ? p.set(key, val) : p.delete(key)
    if (key !== 'page') p.set('page', '1')
    router.push(`/find-doctors?${p.toString()}`)
  }

  const fetchDoctors = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await api.get('/doctors', { params: { search, specialization, sortBy, page, limit: 9 } })
      setDoctors(data.doctors)
      setTotal(data.total)
      setPages(data.pages)
    } finally {
      setLoading(false)
    }
  }, [search, specialization, sortBy, page])

  useEffect(() => { fetchDoctors() }, [fetchDoctors])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Page Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">
            Find a Physician
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Browse verified physicians across all medical specialties.
          </p>

          {/* Search & Filters */}
          <div className="mt-6 flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <MagnifyingGlass className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                placeholder="Search by name or specialty..."
                defaultValue={search}
                onChange={e => updateParam('search', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
              />
            </div>

            <select
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
              value={specialization}
              onChange={e => updateParam('specialization', e.target.value)}
            >
              <option value="">All Specialties</option>
              {SPECS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select
              className="px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
              value={sortBy}
              onChange={e => updateParam('sortBy', e.target.value)}
            >
              <option value="name">Sort: Name</option>
              <option value="fee_asc">Fee: Low to High</option>
              <option value="fee_desc">Fee: High to Low</option>
              <option value="experience">Most Experience</option>
              <option value="rating">Highest Rated</option>
            </select>

            {/* View Toggle */}
            <div className="flex gap-1 p-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              <button
                onClick={() => setLayout('card')}
                className={`p-2 rounded-lg transition-all ${layout === 'card' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                aria-label="Card view"
              >
                <GridFour className="w-4 h-4" />
              </button>
              <button
                onClick={() => setLayout('table')}
                className={`p-2 rounded-lg transition-all ${layout === 'table' ? 'bg-teal-600 text-white' : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                aria-label="Table view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Specialty Pill Strip */}
          {!specialization && (
            <div className="mt-4 flex flex-wrap gap-2">
              {SPECS.map(s => (
                <button
                  key={s}
                  onClick={() => updateParam('specialization', s)}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-teal-950/50 hover:text-teal-700 dark:hover:text-teal-300 hover:border-teal-200 dark:hover:border-teal-800 border border-transparent transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-900 dark:text-white">{total}</span> physicians found
            {specialization && <> in <span className="font-semibold text-teal-600 dark:text-teal-400">{specialization}</span></>}
          </p>
          {specialization && (
            <button
              onClick={() => updateParam('specialization', '')}
              className="text-xs text-rose-500 dark:text-rose-400 hover:underline"
            >
              Clear filter
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="h-72 rounded-3xl bg-slate-100 dark:bg-slate-900 animate-pulse" aria-hidden />
            ))}
          </div>
        ) : doctors.length === 0 ? (
          <div className="text-center py-20 px-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <Stethoscope className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">No physicians found</h3>
            <p className="text-sm text-slate-500 mb-4">Try adjusting your search or clearing the specialty filter.</p>
            <button
              onClick={() => updateParam('specialization', '')}
              className="px-5 py-2.5 rounded-xl bg-teal-600 text-white font-medium text-sm"
            >
              Show All Physicians
            </button>
          </div>
        ) : layout === 'card' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map(doc => (
              <div
                key={doc._id}
                className="rounded-3xl p-6 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-elevated hover:border-teal-500/30 dark:hover:border-teal-500/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="relative w-14 h-14 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center overflow-hidden shrink-0 border border-teal-500/20">
                      {doc.profileImage ? (
                        <Image src={doc.profileImage} alt={doc.doctorName} width={56} height={56} className="object-cover w-full h-full" />
                      ) : (
                        <Stethoscope className="w-7 h-7" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1 mb-1">
                        <h3 className="font-bold text-slate-900 dark:text-white text-sm truncate">{doc.doctorName}</h3>
                        <ShieldCheck className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
                      </div>
                      <span className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                        {doc.specialization}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400 mb-5">
                    <div className="flex items-center gap-2 truncate">
                      <Hospital className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{doc.hospitalName || 'Affiliated Clinical Center'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>{doc.experience} years experience</span>
                      <div className="flex items-center gap-1 text-amber-500 font-semibold">
                        <Star className="w-3.5 h-3.5" />
                        <span>{doc.averageRating ? doc.averageRating.toFixed(1) : '5.0'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-medium">
                      Consultation
                    </span>
                    <span className="text-lg font-bold text-slate-900 dark:text-white">৳{doc.consultationFee}</span>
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
        ) : (
          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
                  <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider">Physician</th>
                  <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider">Specialty</th>
                  <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider hidden sm:table-cell">Experience</th>
                  <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider">Fee</th>
                  <th className="text-left px-6 py-4 font-semibold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider hidden md:table-cell">Rating</th>
                  <th className="px-6 py-4" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {doctors.map(doc => (
                  <tr key={doc._id} className="hover:bg-slate-50 dark:hover:bg-slate-950/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 border border-teal-500/20 overflow-hidden">
                          {doc.profileImage
                            ? <Image src={doc.profileImage} alt={doc.doctorName} width={32} height={32} className="w-full h-full object-cover" />
                            : <Stethoscope className="w-4 h-4" />
                          }
                        </div>
                        <span className="font-semibold text-slate-900 dark:text-white">{doc.doctorName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-teal-700 dark:text-teal-300 font-medium text-xs">{doc.specialization}</td>
                    <td className="px-6 py-4 text-slate-500 dark:text-slate-400 hidden sm:table-cell text-xs">{doc.experience} yrs</td>
                    <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">৳{doc.consultationFee}</td>
                    <td className="px-6 py-4 hidden md:table-cell">
                      <div className="flex items-center gap-1 text-amber-500 text-xs font-semibold">
                        <Star className="w-3.5 h-3.5" />
                        {doc.averageRating ? doc.averageRating.toFixed(1) : '5.0'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/doctors/${doc._id}`}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
                      >
                        Book
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex justify-center items-center gap-2 mt-10">
            {[...Array(pages)].map((_, i) => (
              <button
                key={i}
                onClick={() => updateParam('page', String(i + 1))}
                className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all ${
                  page === i + 1
                    ? 'bg-teal-600 text-white shadow-sm shadow-teal-600/20'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
