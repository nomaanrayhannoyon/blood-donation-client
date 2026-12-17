import type { Metadata } from "next";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { DonationDetail } from "@/components/donations/donation-detail";

export const metadata: Metadata = {
  title: "Request details",
  description: "Blood donation request details.",
};

export default async function DonationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <ProtectedRoute>
      <DonationDetail id={id} />
    </ProtectedRoute>
  );
}
