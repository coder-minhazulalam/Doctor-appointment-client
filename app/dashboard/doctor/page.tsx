'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import useAuth from '@/hooks/useAuth'
import usePageTitle from '@/hooks/usePageTitle'
import { Appointment } from '@/types'

type DoctorStats = { totalPatients: number; todaysAppointments: number; reviewsReceived: number }

export default function DoctorOverview() {
  usePageTitle('Doctor Dashboard')
  const { user } = useAuth()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [stats, setStats] = useState<DoctorStats | null>(null)

  useEffect(() => {
    api.get('/appointments/doctor').then(r => setAppointments(r.data))
    api.get('/appointments/doctor/stats').then(r => setStats(r.data)).catch(() => {})
  }, [])

  const pending = appointments.filter(a => a.appointmentStatus === 'pending').length
  const confirmed = appointments.filter(a => a.appointmentStatus === 'confirmed').length

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Doctor Dashboard</h1>
      <p className="text-base-content/60 mb-6">Welcome, {user?.name}</p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Patients', value: stats?.totalPatients ?? '-', color: 'text-primary' },
          { label: "Today's Appointments", value: stats?.todaysAppointments ?? '-', color: 'text-info' },
          { label: 'Reviews Received', value: stats?.reviewsReceived ?? '-', color: 'text-warning' },
          { label: 'Pending Requests', value: pending, color: 'text-secondary' },
        ].map(s => (
          <div key={s.label} className="stat bg-base-100 rounded-2xl shadow">
            <div className="stat-title text-xs">{s.label}</div>
            <div className={`stat-value text-2xl ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title">Upcoming Appointments ({confirmed} confirmed)</h2>
          <div className="overflow-x-auto">
            <table className="table table-sm">
              <thead><tr><th>Date</th><th>Time</th><th>Status</th><th>Payment</th></tr></thead>
              <tbody>
                {appointments.filter(a => a.appointmentStatus !== 'completed').slice(0, 5).map(a => (
                  <tr key={a._id}>
                    <td>{a.appointmentDate}</td>
                    <td>{a.appointmentTime}</td>
                    <td><div className="badge badge-sm badge-warning">{a.appointmentStatus}</div></td>
                    <td><div className={`badge badge-sm ${a.paymentStatus === 'paid' ? 'badge-success' : 'badge-ghost'}`}>{a.paymentStatus}</div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
