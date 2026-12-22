'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'

interface Stats { totalUsers: number; totalDoctors: number; totalAppointments: number; totalRevenue: number }

export default function AdminOverview() {
  const [stats, setStats] = useState<Stats | null>(null)

  useEffect(() => { api.get('/admin/stats').then(r => setStats(r.data)) }, [])

  const cards = stats ? [
    { label: 'Total Users', value: stats.totalUsers, color: 'text-primary' },
    { label: 'Verified Doctors', value: stats.totalDoctors, color: 'text-secondary' },
    { label: 'Appointments', value: stats.totalAppointments, color: 'text-info' },
    { label: 'Revenue', value: `৳${stats.totalRevenue.toFixed(0)}`, color: 'text-success' },
  ] : []

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      {!stats ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_,i) => <div key={i} className="stat bg-base-100 rounded-2xl shadow animate-pulse h-24" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map(c => (
            <div key={c.label} className="stat bg-base-100 rounded-2xl shadow">
              <div className="stat-title text-xs">{c.label}</div>
              <div className={`stat-value text-2xl ${c.color}`}>{c.value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
