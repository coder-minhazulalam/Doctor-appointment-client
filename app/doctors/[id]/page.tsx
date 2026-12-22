'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import api from '@/lib/axios'
import { Doctor } from '@/types'
import useAuth from '@/hooks/useAuth'
import toast from 'react-hot-toast'
import { Stethoscope, Star, Hospital, ShieldCheck, Clock, CalendarCheck, ArrowRight, CheckCircle } from '@phosphor-icons/react/dist/ssr'

export default function DoctorDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = useAuth()
  const router = useRouter()
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ appointmentDate: '', appointmentTime: '', symptoms: '' })
  const [booking, setBooking] = useState(false)

  useEffect(() => {
    api.get(`/doctors/${id}`)
      .then(r => setDoctor(r.data))
      .catch(() => router.push('/find-doctors'))
  }, [id, router])

  const handleBook = async () => {
    if (!user) return router.push('/auth/login')
    if (!form.appointmentDate || !form.appointmentTime) {
      return toast.error('Please select a date and time slot.')
    }
    setBooking(true)
    try {
      await api.post('/appointments', { doctorId: id, ...form })
      toast.success('Appointment confirmed. Proceed to payment from your patient dashboard.')
      setShowModal(false)
    } catch (e: any) {
      toast.error(e.response?.data?.message || 'Booking failed. Please try again.')
    } finally {
      setBooking(false)
    }
  }

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-teal-600/30 border-t-teal-600 rounded-full animate-spin" />
          <p className="text-sm text-slate-500">Loading physician profile...</p>
        </div>
      </div>
    )
  }

  const availableSlots = doctor.availableSlots?.length
    ? doctor.availableSlots
    : ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM']

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            {/* Avatar */}
            <div className="relative w-28 h-28 rounded-3xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center overflow-hidden shrink-0">
              {doctor.profileImage ? (
                <Image
                  src={doctor.profileImage}
                  alt={doctor.doctorName}
                  width={112}
                  height={112}
                  className="object-cover w-full h-full"
                />
              ) : (
                <Stethoscope className="w-14 h-14" />
              )}
            </div>

            {/* Profile Info */}
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {doctor.doctorName}
                    </h1>
                    <ShieldCheck className="w-6 h-6 text-teal-600 dark:text-teal-400 shrink-0" />
                  </div>
                  <p className="text-teal-700 dark:text-teal-300 font-semibold text-base mb-1">
                    {doctor.specialization}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                    <Hospital className="w-4 h-4" />
                    <span>{doctor.hospitalName || 'Affiliated Clinical Center'}</span>
                  </div>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-3 shrink-0">
                  <div className="text-right">
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-medium">Consultation Fee</span>
                    <span className="text-3xl font-bold text-slate-900 dark:text-white">৳{doctor.consultationFee}</span>
                  </div>
                  <button
                    onClick={() => setShowModal(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold shadow-md shadow-teal-600/20 active:scale-[0.98] transition-all"
                  >
                    <CalendarCheck className="w-5 h-5" />
                    <span>Book Appointment</span>
                  </button>
                </div>
              </div>

              {/* Quick Stat Badges */}
              <div className="flex flex-wrap gap-3">
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  {doctor.experience} years experience
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <Star className="w-4 h-4 text-amber-500" />
                  {doctor.averageRating ? doctor.averageRating.toFixed(1) : '5.0'} rating
                  {doctor.reviewCount ? ` (${doctor.reviewCount} reviews)` : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Body */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Qualifications */}
            {doctor.qualifications && (
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h2 className="font-bold text-slate-900 dark:text-white mb-3 text-base">
                  Clinical Qualifications
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {doctor.qualifications}
                </p>
              </div>
            )}

            {/* Available Days */}
            {doctor.availableDays?.length > 0 && (
              <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                <h2 className="font-bold text-slate-900 dark:text-white mb-4 text-base">
                  Clinic Days
                </h2>
                <div className="flex flex-wrap gap-2">
                  {doctor.availableDays.map(d => (
                    <div
                      key={d}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border border-teal-200/60 dark:border-teal-800/60 text-xs font-semibold"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* What to Expect */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <h2 className="font-bold text-slate-900 dark:text-white mb-4 text-base">
                What to Expect
              </h2>
              <div className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                {[
                  'Comprehensive clinical evaluation and medical history review.',
                  'Personalized diagnosis and evidence-based treatment plan.',
                  'Digital prescription and specialist referral if indicated.',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-[10px] font-bold">{idx + 1}</span>
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Quick Booking Card */}
          <div>
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm sticky top-24">
              <h2 className="font-bold text-slate-900 dark:text-white mb-4 text-base flex items-center gap-2">
                <Clock className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                Available Slots
              </h2>

              <div className="grid grid-cols-2 gap-2 mb-6">
                {availableSlots.slice(0, 6).map(slot => (
                  <button
                    key={slot}
                    onClick={() => { setForm(f => ({ ...f, appointmentTime: slot })); setShowModal(true) }}
                    className="p-2.5 rounded-xl text-center text-xs font-semibold bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-teal-500/50 hover:bg-teal-50 dark:hover:bg-teal-950/50 hover:text-teal-700 dark:hover:text-teal-300 transition-all"
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowModal(true)}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-md shadow-teal-600/20 active:scale-[0.98] transition-all"
              >
                <span>Confirm Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 justify-center">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-500" />
                <span>Instant confirmation - No waiting</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Confirm Booking</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">with {doctor.doctorName}</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 flex items-center justify-center hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                aria-label="Close modal"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Appointment Date
                </label>
                <input
                  type="date"
                  value={form.appointmentDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setForm(f => ({ ...f, appointmentDate: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Time Slot
                </label>
                <select
                  value={form.appointmentTime}
                  onChange={e => setForm(f => ({ ...f, appointmentTime: e.target.value }))}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all"
                >
                  <option value="">Select a time slot</option>
                  {availableSlots.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                  Symptoms or Notes <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <textarea
                  rows={3}
                  value={form.symptoms}
                  onChange={e => setForm(f => ({ ...f, symptoms: e.target.value }))}
                  placeholder="Briefly describe your symptoms or reason for visit..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500 transition-all resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleBook}
                disabled={!form.appointmentDate || !form.appointmentTime || booking}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-md shadow-teal-600/20 active:scale-[0.98] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {booking ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Confirm Visit</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
