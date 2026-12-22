'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { Doctor } from '@/types'
import toast from 'react-hot-toast'

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([])

  const load = () => api.get('/admin/doctors').then(r => setDoctors(r.data))
  useEffect(() => { load() }, [])

  const verify = async (id: string, verificationStatus: string) => {
    await api.patch(`/admin/doctors/${id}/verify`, { verificationStatus })
    toast.success(`Doctor ${verificationStatus}`)
    load()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Doctor Management</h1>
      <div className="overflow-x-auto card bg-base-100 shadow">
        <table className="table">
          <thead><tr><th>Name</th><th>Specialization</th><th>Fee</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {doctors.map(d => (
              <tr key={d._id}>
                <td className="font-medium">{d.doctorName}</td>
                <td>{d.specialization}</td>
                <td>৳{d.consultationFee}</td>
                <td>
                  <div className={`badge badge-sm ${d.verificationStatus === 'verified' ? 'badge-success' : d.verificationStatus === 'rejected' ? 'badge-error' : 'badge-warning'}`}>
                    {d.verificationStatus}
                  </div>
                </td>
                <td className="flex gap-1">
                  {d.verificationStatus !== 'verified' && (
                    <button className="btn btn-xs btn-success" onClick={() => verify(d._id, 'verified')}>Verify</button>
                  )}
                  {d.verificationStatus !== 'rejected' && (
                    <button className="btn btn-xs btn-error btn-outline" onClick={() => verify(d._id, 'rejected')}>Reject</button>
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
