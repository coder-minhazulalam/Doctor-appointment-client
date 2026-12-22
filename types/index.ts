export interface User {
  _id: string
  name: string
  email: string
  photo?: string
  phone?: string
  gender?: string
  role: 'patient' | 'doctor' | 'admin'
  status: 'active' | 'suspended'
  createdAt: string
}

export interface Doctor {
  _id: string
  doctorName: string
  specialization: string
  qualifications: string
  experience: number
  consultationFee: number
  hospitalName: string
  profileImage?: string
  availableDays: string[]
  availableSlots: string[]
  verificationStatus: 'pending' | 'verified' | 'rejected'
  averageRating: number
  reviewCount: number
  userId: string
}

export interface Appointment {
  _id: string
  patientId: string
  patientEmail: string
  doctorId: string
  appointmentDate: string
  appointmentTime: string
  symptoms?: string
  appointmentStatus: 'pending' | 'confirmed' | 'completed' | 'cancelled'
  paymentStatus: 'unpaid' | 'paid'
  createdAt: string
}

export interface Review {
  _id: string
  patientId: string
  patientEmail: string
  doctorId: string
  rating: number
  reviewText: string
  createdAt: string
}

export interface Payment {
  _id: string
  appointmentId: string
  patientId: string
  doctorId: string
  amount: number
  transactionId: string
  paymentDate: string
}

export interface Prescription {
  _id: string
  doctorId: string
  patientId: string
  appointmentId: string
  diagnosis: string
  medications: { name: string; dosage: string; duration: string }[]
  notes?: string
  createdAt: string
}
