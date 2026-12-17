import type { Metadata } from "next";
import Link from "next/link";

import { ProfileCard } from "@/components/dashboard/profile-card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "My profile",
  description: "View and update your VitalDrop donor profile.",
};

export default function ProfilePage() {
  return (
    <main className="container-page flex min-h-screen flex-col items-center gap-6 py-12">
      <div className="w-full max-w-3xl">
        <Button asChild variant="ghost" size="sm">
          <Link href="/dashboard">← Back to dashboard</Link>
        </Button>
      </div>
      <ProfileCard />
    </main>
  );
}
