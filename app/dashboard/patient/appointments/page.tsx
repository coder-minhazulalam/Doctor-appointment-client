'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { Appointment } from '@/types'
import toast from 'react-hot-toast'
import usePageTitle from '@/hooks/usePageTitle'
import StripeCheckout from '@/components/payments/StripeCheckout'

const TIME_SLOTS = ['09:00 AM','10:00 AM','11:00 AM','12:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM']

export default function PatientAppointments() {
  usePageTitle('My Appointments')
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [loading, setLoading] = useState(true)
  const [payTarget, setPayTarget] = useState<Appointment | null>(null)
  const [rescheduleTarget, setRescheduleTarget] = useState<Appointment | null>(null)
  const [rescheduleForm, setRescheduleForm] = useState({ appointmentDate: '', appointmentTime: '' })
  const [rescheduling, setRescheduling] = useState(false)

  const load = () => api.get('/appointments/my').then(r => setAppointments(r.data)).finally(() => setLoading(false))

  useEffect(() => { load() }, [])

  const cancelAppointment = async (id: string) => {
    if (!confirm('Cancel this appointment?')) return
    await api.patch(`/appointments/${id}/cancel`)
    toast.success('Appointment cancelled')
    load()
  }

  const openReschedule = (a: Appointment) => {
    setRescheduleTarget(a)
    setRescheduleForm({ appointmentDate: a.appointmentDate, appointmentTime: a.appointmentTime })
  }

  const submitReschedule = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!rescheduleTarget) return
    setRescheduling(true)
    try {
      await api.patch(`/appointments/${rescheduleTarget._id}/reschedule`, rescheduleForm)
      toast.success('Appointment rescheduled')
      setRescheduleTarget(null)
      load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Reschedule failed')
    } finally {
      setRescheduling(false)
    }
  }

  if (loading) return <div className="flex justify-center py-10"><span className="loading loading-spinner loading-lg text-primary" /></div>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Appointments</h1>
      {appointments.length === 0 ? (
        <div className="card bg-base-100 shadow p-8 text-center text-base-content/60">No appointments found.</div>
      ) : (
        <div className="overflow-x-auto card bg-base-100 shadow">
          <table className="table">
            <thead><tr><th>Date</th><th>Time</th><th>Symptoms</th><th>Status</th><th>Payment</th><th>Action</th></tr></thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a._id}>
                  <td>{a.appointmentDate}</td>
                  <td>{a.appointmentTime}</td>
                  <td className="max-w-xs truncate">{a.symptoms || '-'}</td>
                  <td><div className={`badge badge-sm ${a.appointmentStatus === 'confirmed' ? 'badge-success' : a.appointmentStatus === 'cancelled' ? 'badge-error' : 'badge-warning'}`}>{a.appointmentStatus}</div></td>
                  <td><div className={`badge badge-sm ${a.paymentStatus === 'paid' ? 'badge-success' : 'badge-ghost'}`}>{a.paymentStatus}</div></td>
                  <td>
                    <div className="flex gap-1">
                      {a.paymentStatus !== 'paid' && a.appointmentStatus !== 'cancelled' && (
                        <button className="btn btn-primary btn-xs" onClick={() => setPayTarget(a)}>Pay Now</button>
                      )}
                      {a.appointmentStatus === 'pending' && (
                        <>
                          <button className="btn btn-ghost btn-xs" onClick={() => openReschedule(a)}>Reschedule</button>
                          <button className="btn btn-error btn-xs" onClick={() => cancelAppointment(a._id)}>Cancel</button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Stripe payment modal */}
      <StripeCheckout
        appointmentId={payTarget?._id || ''}
        amount={50}
        open={!!payTarget}
        onClose={() => setPayTarget(null)}
        onPaid={() => { toast.success('Payment completed. Appointment confirmed.'); load() }}
      />

      {/* Reschedule modal */}
      {rescheduleTarget && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-sm p-6">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Reschedule Appointment</h3>
            <form onSubmit={submitReschedule} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-slate-700 dark:text-slate-200">New Date</label>
                <input
                  type="date"
                  required
                  value={rescheduleForm.appointmentDate}
                  onChange={e => setRescheduleForm(f => ({ ...f, appointmentDate: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5 text-slate-700 dark:text-slate-200">New Time Slot</label>
                <select
                  required
                  value={rescheduleForm.appointmentTime}
                  onChange={e => setRescheduleForm(f => ({ ...f, appointmentTime: e.target.value }))}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                >
                  <option value="" disabled>Select a slot</option>
                  {TIME_SLOTS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="flex gap-2">
                <button type="button" className="btn btn-ghost flex-1" onClick={() => setRescheduleTarget(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary flex-1" disabled={rescheduling}>
                  {rescheduling ? <span className="loading loading-spinner loading-sm" /> : 'Confirm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
