'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { User } from '@/types'
import toast from 'react-hot-toast'

const ROLES = ['patient', 'doctor', 'admin'] as const

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([])

  const load = () => api.get('/admin/users').then(r => setUsers(r.data))
  useEffect(() => { load() }, [])

  const toggleStatus = async (id: string, current: string) => {
    const status = current === 'active' ? 'suspended' : 'active'
    await api.patch(`/admin/users/${id}/status`, { status })
    toast.success(`User ${status}`)
    load()
  }

  const changeRole = async (id: string, role: string) => {
    await api.patch(`/admin/users/${id}/role`, { role })
    toast.success(`Role changed to ${role}`)
    load()
  }

  const deleteUser = async (id: string) => {
    if (!confirm('Delete this user?')) return
    await api.delete(`/admin/users/${id}`)
    toast.success('User deleted')
    load()
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">User Management</h1>
      <div className="overflow-x-auto card bg-base-100 shadow">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td className="font-medium">{u.name}</td>
                <td className="text-sm">{u.email}</td>
                <td>
                  <select
                    value={u.role}
                    onChange={e => changeRole(u._id, e.target.value)}
                    className="select select-xs select-bordered capitalize"
                  >
                    {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </td>
                <td><div className={`badge badge-sm ${u.status === 'active' ? 'badge-success' : 'badge-error'}`}>{u.status}</div></td>
                <td className="flex gap-1">
                  <button className="btn btn-xs btn-ghost" onClick={() => toggleStatus(u._id, u.status)}>
                    {u.status === 'active' ? 'Suspend' : 'Activate'}
                  </button>
                  <button className="btn btn-xs btn-error btn-ghost" onClick={() => deleteUser(u._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
