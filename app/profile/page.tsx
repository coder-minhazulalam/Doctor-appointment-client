'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import api from '@/lib/axios'
import useAuth from '@/hooks/useAuth'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: '', photo: '', phone: '', gender: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (user) setForm({ name: user.name || '', photo: user.photo || '', phone: (user as any).phone || '', gender: (user as any).gender || '' })
  }, [user])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put('/users/profile', form)
      toast.success('Profile updated')
    } catch {
      toast.error('Update failed')
    } finally {
      setSaving(false)
    }
  }

  if (!user) return <div className="flex justify-center py-20"><span className="loading loading-spinner loading-lg text-primary" /></div>

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-3xl">
              {form.photo ? <Image src={form.photo} alt={form.name} width={64} height={64} className="rounded-full w-16 h-16 object-cover" /> : '👤'}
            </div>
            <div>
              <p className="font-bold text-lg">{user.name}</p>
              <p className="text-sm text-base-content/60">{user.email}</p>
              <div className="badge badge-primary badge-sm mt-1 capitalize">{user.role}</div>
            </div>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="label"><span className="label-text">Full Name</span></label>
              <input className="input input-bordered w-full" value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="label"><span className="label-text">Photo URL</span></label>
              <input className="input input-bordered w-full" value={form.photo} placeholder="https://..."
                onChange={e => setForm(f => ({ ...f, photo: e.target.value }))} />
            </div>
            <div>
              <label className="label"><span className="label-text">Phone</span></label>
              <input className="input input-bordered w-full" value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
            </div>
            <div>
              <label className="label"><span className="label-text">Gender</span></label>
              <select className="select select-bordered w-full" value={form.gender}
                onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}>
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary w-full" disabled={saving}>
              {saving ? <span className="loading loading-spinner loading-sm" /> : 'Save Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
