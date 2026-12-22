'use client'

import { useState, useEffect } from 'react'
import api from '@/lib/axios'
import toast from 'react-hot-toast'

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
const DEFAULT_SLOTS = ['09:00 AM','10:00 AM','11:00 AM','12:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM']

export default function DoctorSchedule() {
  const [selectedDays, setSelectedDays] = useState<string[]>([])
  const [selectedSlots, setSelectedSlots] = useState<string[]>([])
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/doctors/profile/me')
      .then(res => {
        if (res.data) {
          if (Array.isArray(res.data.availableDays)) setSelectedDays(res.data.availableDays)
          if (Array.isArray(res.data.availableSlots)) setSelectedSlots(res.data.availableSlots)
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const toggleDay = (d: string) =>
    setSelectedDays(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])

  const toggleSlot = (s: string) =>
    setSelectedSlots(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])

  const save = async () => {
    setSaving(true)
    try {
      await api.put('/doctors/profile', { availableDays: selectedDays, availableSlots: selectedSlots })
      toast.success('Schedule updated')
    } catch {
      toast.error('Update failed')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Manage Schedule</h1>

      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title text-base mb-3">Available Days</h2>
          <div className="flex flex-wrap gap-2">
            {DAYS.map(d => (
              <button key={d} onClick={() => toggleDay(d)}
                className={`btn btn-sm ${selectedDays.includes(d) ? 'btn-primary' : 'btn-outline'}`}>
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title text-base mb-3">Available Time Slots</h2>
          <div className="flex flex-wrap gap-2">
            {DEFAULT_SLOTS.map(s => (
              <button key={s} onClick={() => toggleSlot(s)}
                className={`btn btn-sm ${selectedSlots.includes(s) ? 'btn-secondary' : 'btn-outline'}`}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button className="btn btn-primary" onClick={save} disabled={saving}>
        {saving ? <span className="loading loading-spinner loading-sm" /> : 'Save Schedule'}
      </button>
    </div>
  )
}
