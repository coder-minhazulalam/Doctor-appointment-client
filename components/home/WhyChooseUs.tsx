'use client'

import { ShieldCheck, Lightning, LockKey, Prescription, VideoCamera, CheckCircle } from '@phosphor-icons/react/dist/ssr'

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50/60 dark:bg-slate-900/40 border-t border-slate-200/70 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-3">
            Why Patients and Doctors Choose Us
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            Verified physicians, clear fees, and one place to book, record, and pay.
          </p>
        </div>

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: spans two columns */}
          <div className="lg:col-span-2 rounded-3xl p-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-elevated transition-all flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 dark:bg-teal-400/5 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                BMDC-Registered Doctors Only
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mb-6">
                Every doctor on MediCare Connect is verified against the Bangladesh Medical and Dental Council register before they can accept appointments.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs font-medium">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>BMDC Verified</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>Hospital Affiliated</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                <span>Patient Rated</span>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-3xl p-8 bg-gradient-to-br from-teal-900 to-slate-900 text-white shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-teal-500/20 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-teal-300 flex items-center justify-center mb-6">
                <VideoCamera className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">Online Consultations</h3>
              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Book video or in-person appointments with doctors across Dhaka, Chittagong, Sylhet, and other major cities.
              </p>
            </div>

            <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs">
              <span className="font-semibold text-teal-200">Secure Platform</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>

          {/* Card 3 */}
          <div className="rounded-3xl p-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-elevated transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6">
                <Prescription className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Digital Prescriptions
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                Prescriptions appear on your dashboard the moment the doctor writes them. Show them at any pharmacy in Bangladesh.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/60 dark:border-slate-700/60 text-xs font-mono text-slate-700 dark:text-slate-300 flex items-center justify-between">
              <span>Rx #MC-9482-BD</span>
              <span className="text-teal-600 dark:text-teal-400 font-semibold">Verified</span>
            </div>
          </div>

          {/* Card 4: spans two columns */}
          <div className="lg:col-span-2 rounded-3xl p-8 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-elevated transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-6">
                <LockKey className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                Clear Fees, No Surprises
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg mb-6">
                Consultation fees are shown upfront in Taka before you book. Payment is handled securely and a receipt lands in your dashboard straight away.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Lightning className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Instant Confirmation</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Encrypted Transactions</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Refund Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
