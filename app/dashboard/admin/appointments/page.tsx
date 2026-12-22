'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { Appointment } from '@/types'

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([])

  useEffect(() => { api.get('/admin/appointments').then(r => setAppointments(r.data)) }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">All Appointments</h1>
      <div className="overflow-x-auto card bg-base-100 shadow">
        <table className="table table-sm">
          <thead><tr><th>Patient</th><th>Date</th><th>Time</th><th>Status</th><th>Payment</th></tr></thead>
          <tbody>
            {appointments.map(a => (
              <tr key={a._id}>
                <td className="text-sm">{a.patientEmail}</td>
                <td>{a.appointmentDate}</td>
                <td>{a.appointmentTime}</td>
                <td><div className={`badge badge-xs ${a.appointmentStatus === 'completed' ? 'badge-success' : a.appointmentStatus === 'cancelled' ? 'badge-error' : 'badge-warning'}`}>{a.appointmentStatus}</div></td>
                <td><div className={`badge badge-xs ${a.paymentStatus === 'paid' ? 'badge-success' : 'badge-ghost'}`}>{a.paymentStatus}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
