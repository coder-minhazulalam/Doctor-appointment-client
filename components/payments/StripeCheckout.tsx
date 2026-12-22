'use client'

import { useState } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js'
import api from '@/lib/axios'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '')

function CheckoutForm({ appointmentId, onSuccess, onError }: {
  appointmentId: string
  onSuccess: () => void
  onError: (msg: string) => void
}) {
  const stripe = useStripe()
  const elements = useElements()
  const [paying, setPaying] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return
    setPaying(true)
    try {
      const { error, paymentIntent } = await stripe.confirmPayment({ elements, redirect: 'if_required' })
      if (error) {
        onError(error.message || 'Payment failed')
      } else if (paymentIntent && paymentIntent.status === 'succeeded') {
        await api.post('/payments/confirm', { appointmentId, paymentIntentId: paymentIntent.id })
        onSuccess()
      }
    } catch {
      onError('Payment processing failed')
    } finally {
      setPaying(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || paying}
        className="btn btn-primary w-full"
      >
        {paying ? <span className="loading loading-spinner loading-sm" /> : 'Pay & Confirm Appointment'}
      </button>
    </form>
  )
}

export default function StripeCheckout({ appointmentId, amount, open, onClose, onPaid }: {
  appointmentId: string
  amount: number
  open: boolean
  onClose: () => void
  onPaid: () => void
}) {
  const [clientSecret, setClientSecret] = useState('')
  const [fee, setFee] = useState(amount)
  const [error, setError] = useState('')

  if (!open) return null

  const startPayment = async () => {
    setError('')
    try {
      const { data } = await api.post('/payments/create-intent', { appointmentId })
      setClientSecret(data.clientSecret)
      setFee(data.amount ?? amount)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Could not start payment')
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg text-slate-900 dark:text-white">Consultation Payment</h3>
          <button className="btn btn-ghost btn-sm" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Pay the consultation fee to confirm your appointment. Payments are processed securely by Stripe.
        </p>

        {!clientSecret ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Consultation Fee</span>
              <span className="text-xl font-bold text-teal-600 dark:text-teal-400">৳{fee}</span>
            </div>
            {error && <div className="alert alert-error text-sm">{error}</div>}
            <button className="btn btn-primary w-full" onClick={startPayment}>
              Continue to Secure Payment
            </button>
          </div>
        ) : (
          <Elements stripe={stripePromise} options={{ clientSecret, appearance: { theme: 'stripe' } }}>
            <CheckoutForm
              appointmentId={appointmentId}
              onSuccess={() => { onPaid(); onClose() }}
              onError={setError}
            />
          </Elements>
        )}
      </div>
    </div>
  )
}
