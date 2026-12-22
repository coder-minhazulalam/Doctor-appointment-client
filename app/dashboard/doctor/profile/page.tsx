'use client'

import { useState, useEffect } from 'react'
import api from '@/lib/axios'
import toast from 'react-hot-toast'

export default function DoctorProfile() {
  const [form, setForm] = useState({
    qualifications: '', experience: '', consultationFee: '', hospitalName: '', profileImage: ''
  })
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/doctors/profile/me')
      .then(res => {
        if (res.data) {
          setForm({
            qualifications: res.data.qualifications || '',
            experience: res.data.experience?.toString() || '',
            consultationFee: res.data.consultationFee?.toString() || '',
            hospitalName: res.data.hospitalName || '',
            profileImage: res.data.profileImage || ''
          })
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const onFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put('/doctors/profile', {
        ...form,
        experience: Number(form.experience),
        consultationFee: Number(form.consultationFee)
      })
      toast.success('Profile updated')
    } catch {
      toast.error('Update failed')
    } finally {
      setSaving(false)
    }
  }

  const f = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }))

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Doctor Profile</h1>
      <div className="card bg-base-100 shadow max-w-2xl">
        <div className="card-body">
          <form onSubmit={onFormSubmit} className="space-y-4">
            <div>
              <label className="label"><span className="label-text">Qualifications</span></label>
              <textarea className="textarea textarea-bordered w-full" rows={2} value={form.qualifications} onChange={f('qualifications')} placeholder="MBBS, MD..." />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label"><span className="label-text">Experience (years)</span></label>
                <input type="number" className="input input-bordered w-full" value={form.experience} onChange={f('experience')} min="0" />
              </div>
              <div>
                <label className="label"><span className="label-text">Consultation Fee (৳ BDT)</span></label>
                <input type="number" className="input input-bordered w-full" value={form.consultationFee} onChange={f('consultationFee')} min="0" />
              </div>
            </div>
            <div>
              <label className="label"><span className="label-text">Hospital Name</span></label>
              <input type="text" className="input input-bordered w-full" value={form.hospitalName} onChange={f('hospitalName')} />
            </div>
            <div>
              <label className="label"><span className="label-text">Profile Image URL</span></label>
              <input type="url" className="input input-bordered w-full" value={form.profileImage} onChange={f('profileImage')} placeholder="https://..." />
            </div>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? <span className="loading loading-spinner loading-sm" /> : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
