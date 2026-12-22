'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { Review } from '@/types'
import toast from 'react-hot-toast'
import usePageTitle from '@/hooks/usePageTitle'

export default function PatientReviews() {
  usePageTitle('My Reviews')
  const [reviews, setReviews] = useState<Review[]>([])
  const [form, setForm] = useState({ doctorId: '', rating: 5, reviewText: '' })
  const [adding, setAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState({ rating: 5, reviewText: '' })

  const load = () => api.get('/reviews/my').then(r => setReviews(r.data))
  useEffect(() => { load() }, [])

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault()
    setAdding(true)
    try {
      await api.post('/reviews', form)
      toast.success('Review added')
      setForm({ doctorId: '', rating: 5, reviewText: '' })
      load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed')
    } finally {
      setAdding(false)
    }
  }

  const startEdit = (r: Review) => {
    setEditingId(r._id)
    setEditForm({ rating: r.rating, reviewText: r.reviewText })
  }

  const submitEdit = async (id: string) => {
    try {
      await api.put(`/reviews/${id}`, editForm)
      toast.success('Review updated')
      setEditingId(null)
      load()
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Update failed')
    }
  }

  const deleteReview = async (id: string) => {
    await api.delete(`/reviews/${id}`)
    toast.success('Review deleted')
    load()
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Reviews</h1>

      <div className="card bg-base-100 shadow">
        <div className="card-body">
          <h2 className="card-title text-base">Add Review</h2>
          <form onSubmit={submitReview} className="space-y-3">
            <input className="input input-bordered w-full" placeholder="Doctor ID" required
              value={form.doctorId} onChange={e => setForm(f => ({ ...f, doctorId: e.target.value }))} />
            <div className="rating">
              {[1,2,3,4,5].map(n => (
                <input key={n} type="radio" name="rating" className="mask mask-star-2 bg-amber-400"
                  checked={form.rating === n} onChange={() => setForm(f => ({ ...f, rating: n }))} />
              ))}
            </div>
            <textarea className="textarea textarea-bordered w-full" rows={3} placeholder="Your experience..." required
              value={form.reviewText} onChange={e => setForm(f => ({ ...f, reviewText: e.target.value }))} />
            <button type="submit" className="btn btn-primary btn-sm" disabled={adding}>
              {adding ? <span className="loading loading-spinner loading-xs" /> : 'Submit'}
            </button>
          </form>
        </div>
      </div>

      <div className="space-y-3">
        {reviews.map(r => (
          <div key={r._id} className="card bg-base-100 shadow">
            <div className="card-body py-4">
              {editingId === r._id ? (
                <div className="space-y-3">
                  <div className="rating">
                    {[1,2,3,4,5].map(n => (
                      <input key={n} type="radio" name={`edit-rating-${r._id}`} className="mask mask-star-2 bg-amber-400"
                        checked={editForm.rating === n} onChange={() => setEditForm(f => ({ ...f, rating: n }))} />
                    ))}
                  </div>
                  <textarea className="textarea textarea-bordered w-full" rows={3} required
                    value={editForm.reviewText}
                    onChange={e => setEditForm(f => ({ ...f, reviewText: e.target.value }))} />
                  <div className="flex gap-2">
                    <button className="btn btn-ghost btn-xs" onClick={() => setEditingId(null)}>Cancel</button>
                    <button className="btn btn-primary btn-xs" onClick={() => submitEdit(r._id)}>Save Changes</button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-amber-400 text-sm">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</div>
                    <p className="text-sm mt-1">{r.reviewText}</p>
                    <p className="text-xs text-base-content/50 mt-1">{new Date(r.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button className="btn btn-ghost btn-xs" onClick={() => startEdit(r)}>Edit</button>
                    <button className="btn btn-ghost btn-xs text-error" onClick={() => deleteReview(r._id)}>Delete</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
