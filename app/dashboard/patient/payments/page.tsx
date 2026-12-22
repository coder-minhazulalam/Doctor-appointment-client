'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { Payment } from '@/types'

export default function PatientPayments() {
  const [payments, setPayments] = useState<Payment[]>([])

  useEffect(() => { api.get('/payments/my').then(r => setPayments(r.data)) }, [])

  const total = payments.reduce((s, p) => s + p.amount, 0)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Payment History</h1>
      <p className="text-base-content/60 mb-6">Total spent: <span className="font-bold text-primary">৳{total.toFixed(0)}</span></p>

      {payments.length === 0 ? (
        <div className="card bg-base-100 shadow p-8 text-center text-base-content/60">No payments yet.</div>
      ) : (
        <div className="overflow-x-auto card bg-base-100 shadow">
          <table className="table">
            <thead><tr><th>Transaction ID</th><th>Amount</th><th>Date</th></tr></thead>
            <tbody>
              {payments.map(p => (
                <tr key={p._id}>
                  <td className="font-mono text-sm">{p.transactionId}</td>
                  <td className="font-semibold text-success">৳{p.amount.toFixed(0)}</td>
                  <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
