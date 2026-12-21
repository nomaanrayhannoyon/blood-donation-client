import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col md:flex-row">
        <DashboardSidebar />
        <div id="main-content" className="min-w-0 flex-1 bg-muted/30 p-4 sm:p-8">{children}</div>
      </div>
    </ProtectedRoute>
  );
}
