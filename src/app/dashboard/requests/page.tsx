import type { Metadata } from "next";

import { RoleGuard } from "@/components/auth/role-guard";
import { MyRequests } from "@/components/donations/my-requests";

export const metadata: Metadata = { title: "My requests" };

export default function RequestsPage() {
  return (
    <RoleGuard roles={["donor"]}>
      <MyRequests />
    </RoleGuard>
  );
}
