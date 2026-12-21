import { PublicOnlyRoute } from "@/components/auth/public-only-route";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PublicOnlyRoute>
      <main id="main-content" className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-12">
        {children}
      </main>
    </PublicOnlyRoute>
  );
}
