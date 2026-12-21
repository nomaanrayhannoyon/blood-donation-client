import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-background via-background to-brand-soft/40 md:flex-row">
        <DashboardSidebar />
        <div id="main-content" className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">{children}</div>
      </div>
    </ProtectedRoute>
  );
}
