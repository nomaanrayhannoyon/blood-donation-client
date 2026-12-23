import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardIdentity } from "@/components/dashboard/dashboard-identity";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { UserProfileMenu } from "@/components/shared/user-profile-menu";

export default function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <ProtectedRoute>
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-background via-background to-brand-soft/40 md:flex-row">
        <DashboardSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-end gap-2 border-b border-border/60 bg-background/80 px-4 backdrop-blur-xl sm:px-8">
            <DashboardIdentity className="mr-auto md:hidden" />
            <ThemeToggle />
            <UserProfileMenu />
          </header>
          <main id="main-content" className="flex-1 p-4 sm:p-8">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
