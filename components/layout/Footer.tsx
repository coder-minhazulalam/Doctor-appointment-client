import Link from 'next/link'
import {
  Heartbeat,
  ShieldCheck,
  Phone,
  Envelope,
  MapPin,
  GithubLogo,
  LinkedinLogo,
  FacebookLogo,
  InstagramLogo,
} from '@phosphor-icons/react/dist/ssr'

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 & 2: Brand & Clinical Notice */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-xl bg-teal-500 text-slate-950 flex items-center justify-center font-bold">
                <Heartbeat className="w-5 h-5 text-slate-950" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                MediCare<span className="text-teal-400">Connect</span>
              </span>
            </Link>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              MediCare Connect helps patients book doctor appointments, keep records, and receive digital prescriptions in one place.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-teal-400" />
              <span>BMDC Verified Doctors · Secure Payments</span>
            </div>

            <div className="pt-2 text-[11px] text-slate-400 max-w-sm">
              Medical Emergency: Call 999 (National Emergency) or 16000 (Jatiya Seba) immediately, or go to your nearest hospital casualty ward.
            </div>
          </div>

          {/* Col 3: Specialties */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4">
              Specialties
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/find-doctors?specialization=Cardiology" className="hover:text-white transition-colors">
                  Cardiology
                </Link>
              </li>
              <li>
                <Link href="/find-doctors?specialization=Neurology" className="hover:text-white transition-colors">
                  Neurology
                </Link>
              </li>
              <li>
                <Link href="/find-doctors?specialization=Orthopedics" className="hover:text-white transition-colors">
                  Orthopedics
                </Link>
              </li>
              <li>
                <Link href="/find-doctors?specialization=Pediatrics" className="hover:text-white transition-colors">
                  Pediatrics
                </Link>
              </li>
              <li>
                <Link href="/find-doctors?specialization=Ophthalmology" className="hover:text-white transition-colors">
                  Ophthalmology
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Portals */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4">
              Patient & Doctor
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/find-doctors" className="hover:text-white transition-colors">
                  Find Doctors
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="hover:text-white transition-colors">
                  Patient Sign In
                </Link>
              </li>
              <li>
                <Link href="/auth/register" className="hover:text-white transition-colors">
                  Register Account
                </Link>
              </li>
              <li>
                <Link href="/dashboard/patient" className="hover:text-white transition-colors">
                  Patient Dashboard
                </Link>
              </li>
              <li>
                <Link href="/dashboard/doctor" className="hover:text-white transition-colors">
                  Doctor Practice Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Support & Clinic */}
          <div>
            <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4">
              Clinical Support
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span>+880 1711-234567</span>
              </li>
              <li className="flex items-center gap-2">
                <Envelope className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span>support@medicareconnect.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                <span>Dhanmondi, Dhaka 1205</span>
              </li>
              <li className="pt-2">
                <Link href="/about" className="hover:text-white transition-colors block">
                  About the Platform
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors block">
                  Contact Support Desk
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 mt-12 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} MediCare Connect Health Systems Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              All Systems Operational
            </span>
            <div className="flex items-center gap-3 text-slate-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white transition-colors">
                <GithubLogo className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors">
                <LinkedinLogo className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-white transition-colors">
                <FacebookLogo className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white transition-colors">
                <InstagramLogo className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
