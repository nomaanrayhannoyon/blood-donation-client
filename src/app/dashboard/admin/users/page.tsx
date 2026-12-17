import type { Metadata } from "next";

import { AdminUsers } from "@/components/admin/admin-users";
import { RoleGuard } from "@/components/auth/role-guard";

export const metadata: Metadata = { title: "Manage users" };

export default function AdminUsersPage() {
  return (
    <RoleGuard roles={["admin"]}>
      <AdminUsers />
    </RoleGuard>
  );
}
