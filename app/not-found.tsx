import Link from 'next/link'
import { Binoculars, Crosshair, FirstAid } from '@phosphor-icons/react/dist/ssr'

export const metadata = { title: 'Page Not Found | MediCare Connect' }

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      {/* Illustration */}
      <div className="relative mb-8" aria-hidden="true">
        <div className="w-40 h-40 rounded-full bg-teal-50 dark:bg-teal-950/40 flex items-center justify-center" />
        <div className="absolute top-3 left-8 w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900/60 flex items-center justify-center rotate-[-12deg]">
          <FirstAid className="w-6 h-6 text-teal-600 dark:text-teal-400" />
        </div>
        <div className="absolute bottom-4 right-7 w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center rotate-[10deg]">
          <Crosshair className="w-7 h-7 text-slate-400" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-3xl bg-white dark:bg-slate-900 shadow-elevated border border-slate-100 dark:border-slate-800 flex items-center justify-center">
            <Binoculars className="w-10 h-10 text-teal-600 dark:text-teal-400" weight="duotone" />
          </div>
        </div>
      </div>

      <p className="text-8xl font-black text-primary/20 mb-2">404</p>
      <h1 className="text-3xl font-bold mb-2">Page Not Found</h1>
      <p className="text-base-content/60 mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn btn-primary">Back to Home</Link>
    </div>
  )
}
