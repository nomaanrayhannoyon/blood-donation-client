import type { Metadata } from "next";

import { RoleGuard } from "@/components/auth/role-guard";
import { RequestEditor } from "@/components/donations/request-editor";

export const metadata: Metadata = { title: "New request" };

export default function NewRequestPage() {
  return (
    <RoleGuard roles={["donor"]}>
      <RequestEditor />
    </RoleGuard>
  );
}
