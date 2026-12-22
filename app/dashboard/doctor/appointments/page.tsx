'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/axios'
import { Appointment } from '@/types'
import toast from 'react-hot-toast'
import usePageTitle from '@/hooks/usePageTitle'

export default function DoctorAppointments() {
  usePageTitle('Appointment Requests')
  const router = useRouter()
  const [appointments, setAppointments] = useState<Appointment[]>([])

  const load = () => api.get('/appointments/doctor').then(r => setAppointments(r.data))
  useEffect(() => { load() }, [])

  const updateStatus = async (id: string, appointmentStatus: string, navigateAfter = false) => {
    try {
      await api.patch(`/appointments/${id}/status`, { appointmentStatus })
      toast.success(appointmentStatus === 'confirmed' ? 'Appointment accepted' : appointmentStatus === 'rejected' ? 'Appointment rejected' : 'Marked as completed')
      if (navigateAfter) {
        router.push('/dashboard/doctor/prescriptions')
      } else {
        load()
      }
    } catch {
      toast.error('Status update failed')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Patient Appointments</h1>
      <div className="overflow-x-auto card bg-base-100 shadow">
        <table className="table">
          <thead><tr><th>Date</th><th>Time</th><th>Symptoms</th><th>Status</th><th>Payment</th><th>Actions</th></tr></thead>
          <tbody>
            {appointments.map(a => (
              <tr key={a._id}>
                <td>{a.appointmentDate}</td>
                <td>{a.appointmentTime}</td>
                <td className="max-w-xs truncate text-sm">{a.symptoms || '-'}</td>
                <td><div className="badge badge-sm badge-outline">{a.appointmentStatus}</div></td>
                <td><div className={`badge badge-sm ${a.paymentStatus === 'paid' ? 'badge-success' : 'badge-ghost'}`}>{a.paymentStatus}</div></td>
                <td>
                  {a.appointmentStatus === 'pending' && a.paymentStatus === 'paid' && (
                    <>
                      <button className="btn btn-success btn-xs mr-1" onClick={() => updateStatus(a._id, 'confirmed')}>Accept</button>
                      <button className="btn btn-error btn-xs mr-1" onClick={() => updateStatus(a._id, 'rejected')}>Reject</button>
                    </>
                  )}
                  {a.appointmentStatus === 'confirmed' && (
                    <button className="btn btn-primary btn-xs" onClick={() => updateStatus(a._id, 'completed', true)}>Complete & Prescribe</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
