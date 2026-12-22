import { Heartbeat, Users, Stethoscope, CheckCircle } from '@phosphor-icons/react/dist/ssr'

export const metadata = { title: 'About Us | MediCare Connect' }

const stats = [
  { n: '200+', label: 'Registered Doctors' },
  { n: '8,500+', label: 'Appointments Booked' },
  { n: '15+', label: 'Medical Specialties' },
  { n: '94%', label: 'Patient Satisfaction' },
]

const pillars = [
  {
    icon: Heartbeat,
    title: 'Our Mission',
    body: 'MediCare Connect was built to make seeing a doctor easier in Bangladesh. We connect patients with BMDC-registered physicians across specialties, with booking, records, and prescriptions in one place.',
  },
  {
    icon: Users,
    title: 'Why We Built This',
    body: 'Getting an appointment in Dhaka or any other city should not take days of phone calls. This platform lets patients find a doctor, pick a time, pay, and collect their prescription without the usual back-and-forth.',
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-teal-900 via-teal-950 to-slate-950 relative overflow-hidden py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            About MediCare Connect
          </h1>
          <p className="text-slate-300 text-lg max-w-xl mx-auto leading-relaxed">
            A way for patients to find specialists and book visits in minutes, without the phone tag.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-20">
          {pillars.map(({ icon: Icon, title, body }, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <div className="w-11 h-11 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-5">
                <Icon className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{title}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 pb-20">
          {stats.map(s => (
            <div key={s.label} className="p-6 rounded-3xl bg-slate-900 dark:bg-slate-800 text-center border border-slate-800 dark:border-slate-700">
              <p className="text-3xl font-bold text-teal-400 font-mono mb-1">{s.n}</p>
              <p className="text-xs text-slate-400 font-medium">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Team Section */}
        <div className="pb-20">
          <div className="p-10 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-11 h-11 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Our Clinical Advisory Team</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                  The people building MediCare Connect work alongside practicing physicians. Our clinical advisors review workflows with an eye on patient safety, evidence-based care standards, and regulatory compliance.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
              {[
                'BMDC Registration Check',
                'Clinical Workflow Review',
                'Patient Safety Standards',
              ].map(item => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
