import type { Metadata } from "next";

import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { RoleGuard } from "@/components/auth/role-guard";

export const metadata: Metadata = { title: "Admin overview" };

export default function AdminPage() {
  return (
    <RoleGuard roles={["admin"]}>
      <AdminDashboard />
    </RoleGuard>
  );
}
