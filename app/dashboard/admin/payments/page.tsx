'use client'

import { useEffect, useState } from 'react'
import api from '@/lib/axios'
import { Payment } from '@/types'

export default function AdminPayments() {
  const [payments, setPayments] = useState<Payment[]>([])

  useEffect(() => { api.get('/admin/payments').then(r => setPayments(r.data)) }, [])

  const total = payments.reduce((s, p) => s + p.amount, 0)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Payment Records</h1>
      <p className="text-base-content/60 mb-6">Total revenue: <span className="font-bold text-success">৳{total.toFixed(0)}</span></p>
      <div className="overflow-x-auto card bg-base-100 shadow">
        <table className="table table-sm">
          <thead><tr><th>Transaction</th><th>Amount</th><th>Date</th></tr></thead>
          <tbody>
            {payments.map(p => (
              <tr key={p._id}>
                <td className="font-mono text-xs">{p.transactionId}</td>
                <td className="text-success font-semibold">৳{p.amount.toFixed(0)}</td>
                <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
