import type { Metadata } from "next";

import { AdminRequests } from "@/components/admin/admin-requests";
import { RoleGuard } from "@/components/auth/role-guard";
import { VolunteerStats } from "@/components/volunteer/volunteer-stats";

export const metadata: Metadata = { title: "Volunteer desk" };

export default function VolunteerPage() {
  return (
    <RoleGuard roles={["admin", "volunteer"]}>
      <div className="space-y-2">
        <h1 className="font-heading text-2xl font-bold">Volunteer desk</h1>
        <p className="text-sm text-muted-foreground">View and filter all requests, and update donation status.</p>
      </div>
      <div className="space-y-6">
        <VolunteerStats />
        <AdminRequests />
      </div>
    </RoleGuard>
  );
}
