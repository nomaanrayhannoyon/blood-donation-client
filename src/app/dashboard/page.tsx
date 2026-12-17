import type { Metadata } from "next";
import Link from "next/link";

import { LogoutButton } from "@/components/auth/logout-button";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your VitalDrop dashboard.",
};

export default function DashboardPage() {
  return (
    <main className="container-page flex min-h-screen flex-col items-center justify-center gap-4 text-center">
      <h1 className="font-heading text-3xl font-bold">Dashboard</h1>
      <p className="max-w-md text-muted-foreground">
        You are signed in. Donor dashboard features will be added in a later phase.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button asChild variant="outline">
          <Link href="/">Back to home</Link>
        </Button>
        <LogoutButton />
      </div>
    </main>
  );
}
