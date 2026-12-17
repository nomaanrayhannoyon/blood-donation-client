import type { Metadata } from "next";

import { AdminRequests } from "@/components/admin/admin-requests";
import { RoleGuard } from "@/components/auth/role-guard";

export const metadata: Metadata = { title: "Manage requests" };

export default function AdminRequestsPage() {
  return (
    <RoleGuard roles={["admin"]}>
      <AdminRequests />
    </RoleGuard>
  );
}
