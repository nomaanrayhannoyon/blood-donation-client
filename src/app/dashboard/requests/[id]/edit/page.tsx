import type { Metadata } from "next";

import { RoleGuard } from "@/components/auth/role-guard";
import { RequestEditor } from "@/components/donations/request-editor";

export const metadata: Metadata = { title: "Edit request" };

export default async function EditRequestPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <RoleGuard roles={["donor"]}>
      <RequestEditor id={id} />
    </RoleGuard>
  );
}
