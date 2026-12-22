import Navbar from '@/components/layout/Navbar'
import DashboardSidebar from '@/components/layout/DashboardSidebar'
import DashboardGuard from '@/components/auth/DashboardGuard'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardGuard>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex flex-1">
          <DashboardSidebar />
          <main className="flex-1 p-6 bg-base-200">{children}</main>
        </div>
      </div>
    </DashboardGuard>
  )
}
