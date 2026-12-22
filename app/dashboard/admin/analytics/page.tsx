'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const COLORS = ['#0d9488', '#06b6d4', '#f59e0b', '#6366f1', '#ec4899', '#22c55e', '#ef4444', '#8b5cf6']

type ChartItem = { name: string; count: number }
type RevenueItem = { month: string; revenue: number }
type DoctorPerformance = { name: string; rating: number; reviews?: number; specialization?: string }

interface AnalyticsData {
  bySpecialization: ChartItem[]
  monthlyRevenue: RevenueItem[]
  appointmentStatus: ChartItem[]
  topDoctors: DoctorPerformance[]
  totals: {
    users: number
    doctors: number
    appointments: number
    revenue: number
  }
}

const EmptyChart = ({ label }: { label: string }) => (
  <div className="h-[260px] flex items-center justify-center text-sm text-base-content/50 border border-dashed border-base-300 rounded-lg">
    {label}
  </div>
)

export default function AdminAnalytics() {
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/admin/analytics')
      .then(r => setData(r.data))
      .catch(() => setError('Unable to load analytics right now.'))
  }, [])

  const summary = data ? [
    { label: 'Users', value: data.totals.users },
    { label: 'Verified Doctors', value: data.totals.doctors },
    { label: 'Appointments', value: data.totals.appointments },
    { label: 'Revenue', value: `৳${data.totals.revenue.toFixed(0)}` },
  ] : []

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-sm text-base-content/60">Track platform revenue, doctor demand, and appointment flow.</p>
        </div>
        <button className="btn btn-disabled btn-sm" title="Coming soon">Generate Reports</button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {!data && !error ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[...Array(4)].map((_, i) => <div key={i} className="h-64 rounded-lg bg-base-200 animate-pulse" />)}
        </div>
      ) : data && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {summary.map(item => (
              <div key={item.label} className="stat bg-base-100 rounded-lg shadow">
                <div className="stat-title text-xs">{item.label}</div>
                <div className="stat-value text-2xl text-primary">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title text-base">Monthly Revenue</h2>
                {data.monthlyRevenue.length ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <LineChart data={data.monthlyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip formatter={(v) => [`$${Number(v || 0)}`, 'Revenue']} />
                      <Line type="monotone" dataKey="revenue" stroke="#0d9488" strokeWidth={3} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : <EmptyChart label="Revenue data will appear after payments are completed." />}
              </div>
            </div>

            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title text-base">Doctor Performance (Rating Based)</h2>
                {data.topDoctors.length ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={data.topDoctors}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} />
                      <Tooltip formatter={(v) => [Number(v || 0).toFixed(1), 'Avg Rating']} />
                      <Bar dataKey="rating" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : <EmptyChart label="Doctor ratings appear after patients submit reviews." />}
              </div>
            </div>

            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title text-base">Doctors by Specialization</h2>
                {data.bySpecialization.length ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie data={data.bySpecialization} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={92} label>
                        {data.bySpecialization.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : <EmptyChart label="Specialization data appears after doctors are verified." />}
              </div>
            </div>

            <div className="card bg-base-100 shadow">
              <div className="card-body">
                <h2 className="card-title text-base">Appointment Status</h2>
                {data.appointmentStatus.length ? (
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie data={data.appointmentStatus} dataKey="count" nameKey="name" cx="50%" cy="50%" innerRadius={58} outerRadius={96} paddingAngle={3}>
                        {data.appointmentStatus.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                ) : <EmptyChart label="Appointment status data appears after bookings are created." />}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
