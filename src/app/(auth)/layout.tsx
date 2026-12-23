import { PublicOnlyRoute } from "@/components/auth/public-only-route";

export default function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <PublicOnlyRoute>
      <main
        id="main-content"
        className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-brand-soft/70 via-background to-mint/5 px-4 py-14 sm:px-6"
      >
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 size-[30rem] rounded-full bg-brand/15 blur-3xl animate-glow" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 size-[28rem] rounded-full bg-mint/10 blur-3xl animate-glow [animation-delay:2s]" />
        <div className="relative w-full max-w-3xl animate-rise">{children}</div>
      </main>
    </PublicOnlyRoute>
  );
}
