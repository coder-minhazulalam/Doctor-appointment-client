'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { Prescription } from '@/types'
import toast from 'react-hot-toast'

export default function DoctorPrescriptions() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ patientId: '', appointmentId: '', diagnosis: '', notes: '', medName: '', medDosage: '', medDuration: '' })
  const [meds, setMeds] = useState<{name:string;dosage:string;duration:string}[]>([])

  const load = () => api.get('/prescriptions/doctor').then(r => setPrescriptions(r.data))
  useEffect(() => { load() }, [])

  const addMed = () => {
    if (!form.medName) return
    setMeds(m => [...m, { name: form.medName, dosage: form.medDosage, duration: form.medDuration }])
    setForm(f => ({ ...f, medName: '', medDosage: '', medDuration: '' }))
  }

  const submitPrescription = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await api.post('/prescriptions', { patientId: form.patientId, appointmentId: form.appointmentId, diagnosis: form.diagnosis, notes: form.notes, medications: meds })
      toast.success('Prescription created')
      setShowForm(false)
      setMeds([])
      load()
    } catch {
      toast.error('Failed to create prescription')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Prescriptions</h1>
        <button className="btn btn-primary btn-sm" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Prescription'}
        </button>
      </div>

      {showForm && (
        <div className="card bg-base-100 shadow">
          <div className="card-body">
            <form onSubmit={submitPrescription} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input className="input input-bordered" placeholder="Patient ID" required value={form.patientId} onChange={e => setForm(f => ({...f,patientId:e.target.value}))} />
                <input className="input input-bordered" placeholder="Appointment ID" required value={form.appointmentId} onChange={e => setForm(f => ({...f,appointmentId:e.target.value}))} />
              </div>
              <textarea className="textarea textarea-bordered w-full" placeholder="Diagnosis" required rows={2} value={form.diagnosis} onChange={e => setForm(f => ({...f,diagnosis:e.target.value}))} />

              <div className="border border-base-300 rounded-lg p-3">
                <p className="text-sm font-semibold mb-2">Medications</p>
                <div className="grid grid-cols-3 gap-2 mb-2">
                  <input className="input input-bordered input-sm" placeholder="Medicine" value={form.medName} onChange={e => setForm(f => ({...f,medName:e.target.value}))} />
                  <input className="input input-bordered input-sm" placeholder="Dosage" value={form.medDosage} onChange={e => setForm(f => ({...f,medDosage:e.target.value}))} />
                  <input className="input input-bordered input-sm" placeholder="Duration" value={form.medDuration} onChange={e => setForm(f => ({...f,medDuration:e.target.value}))} />
                </div>
                <button type="button" className="btn btn-ghost btn-xs" onClick={addMed}>+ Add</button>
                {meds.map((m,i) => <div key={i} className="text-sm text-base-content/70">{m.name} ({m.dosage}, {m.duration})</div>)}
              </div>

              <textarea className="textarea textarea-bordered w-full" placeholder="Notes (optional)" rows={2} value={form.notes} onChange={e => setForm(f => ({...f,notes:e.target.value}))} />
              <button type="submit" className="btn btn-primary">Save Prescription</button>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {prescriptions.map(p => (
          <div key={p._id} className="card bg-base-100 shadow">
            <div className="card-body py-4">
              <div className="font-semibold">{p.diagnosis}</div>
              <div className="text-sm text-base-content/60">{new Date(p.createdAt).toLocaleDateString()}</div>
              {p.medications?.length > 0 && (
                <div className="mt-2">
                  {p.medications.map((m, i) => <div key={i} className="text-sm">• {m.name} ({m.dosage}, {m.duration})</div>)}
                </div>
              )}
              {p.notes && <p className="text-sm text-base-content/70 mt-1">{p.notes}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
