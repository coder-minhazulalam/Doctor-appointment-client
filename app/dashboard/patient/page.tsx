'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import useAuth from '@/hooks/useAuth'
import usePageTitle from '@/hooks/usePageTitle'
import { Appointment, Payment } from '@/types'
import { Star, Stethoscope } from '@phosphor-icons/react/dist/ssr'

type Favorite = { name: string; specialization?: string; visits: number }

export default function PatientOverview() {
  usePageTitle('Patient Dashboard')
  const { user } = useAuth()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [payments, setPayments] = useState<Payment[]>([])
  const [favorites, setFavorites] = useState<Favorite[]>([])

  useEffect(() => {
    api.get('/appointments/my').then(r => setAppointments(r.data))
    api.get('/payments/my').then(r => setPayments(r.data))
    api.get('/appointments/my/favorites').then(r => setFavorites(r.data)).catch(() => {})
  }, [])

  const totalSpent = payments.reduce((s, p) => s + p.amount, 0)
  const pending = appointments.filter(a => a.appointmentStatus === 'pending').length
  const completed = appointments.filter(a => a.appointmentStatus === 'completed').length

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Welcome, {user?.name}</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Appointments', value: appointments.length, color: 'text-primary' },
          { label: 'Pending', value: pending, color: 'text-warning' },
          { label: 'Completed', value: completed, color: 'text-success' },
          { label: 'Total Spent', value: `৳${totalSpent.toFixed(0)}`, color: 'text-secondary' },
        ].map(s => (
          <div key={s.label} className="stat bg-base-100 rounded-2xl shadow">
            <div className="stat-title text-xs">{s.label}</div>
            <div className={`stat-value text-2xl ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title text-lg mb-3">Recent Appointments</h2>
          {appointments.length === 0 ? (
            <p className="text-base-content/60 text-sm">No appointments yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table table-sm">
                <thead><tr><th>Date</th><th>Time</th><th>Status</th><th>Payment</th></tr></thead>
                <tbody>
                  {appointments.slice(0, 5).map(a => (
                    <tr key={a._id}>
                      <td>{a.appointmentDate}</td>
                      <td>{a.appointmentTime}</td>
                      <td><div className={`badge badge-sm ${a.appointmentStatus === 'confirmed' ? 'badge-success' : a.appointmentStatus === 'pending' ? 'badge-warning' : 'badge-ghost'}`}>{a.appointmentStatus}</div></td>
                      <td><div className={`badge badge-sm ${a.paymentStatus === 'paid' ? 'badge-success' : 'badge-error'}`}>{a.paymentStatus}</div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Favorite Doctors */}
      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title text-lg mb-3">Favorite Doctors</h2>
          {favorites.length === 0 ? (
            <p className="text-base-content/60 text-sm">Book appointments to see your most visited doctors here.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {favorites.map((f, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-base-300">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{f.name}</div>
                    <div className="text-xs text-base-content/50 truncate">{f.specialization || 'Specialist'}</div>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-xs font-semibold text-amber-500">
                    <Star className="w-3.5 h-3.5" /> {f.visits}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
