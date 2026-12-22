'use client'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Navbar from './Navbar'
import Footer from './Footer'

// Route-based dynamic page titles (covers every page in one place)
const TITLES: [prefix: string, title: string][] = [
  ['/find-doctors', 'Find Doctors'],
  ['/doctors/', 'Doctor Details'],
  ['/about', 'About Us'],
  ['/contact', 'Contact Us'],
  ['/dashboard/admin/analytics', 'Analytics'],
  ['/dashboard/admin/appointments', 'All Appointments'],
  ['/dashboard/admin/doctors', 'Manage Doctors'],
  ['/dashboard/admin/payments', 'Payment Records'],
  ['/dashboard/admin/users', 'Manage Users'],
  ['/dashboard/admin', 'Admin Dashboard'],
  ['/dashboard/doctor/appointments', 'Appointment Requests'],
  ['/dashboard/doctor/prescriptions', 'Prescriptions'],
  ['/dashboard/doctor/schedule', 'Manage Schedule'],
  ['/dashboard/doctor/profile', 'Clinic Profile'],
  ['/dashboard/doctor', 'Doctor Dashboard'],
  ['/dashboard/patient/appointments', 'My Appointments'],
  ['/dashboard/patient/payments', 'Payment History'],
  ['/dashboard/patient/reviews', 'My Reviews'],
  ['/dashboard/patient', 'Patient Dashboard'],
  ['/profile', 'My Profile'],
]

export default function ConditionalNavFooter({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  useEffect(() => {
    const match = TITLES.find(([prefix]) => pathname.startsWith(prefix))
    document.title = match ? `${match[1]} | MediCare Connect` : 'MediCare Connect'
  }, [pathname])

  const hideNav = pathname.startsWith('/dashboard') || pathname.startsWith('/auth')
  if (hideNav) return <>{children}</>
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
