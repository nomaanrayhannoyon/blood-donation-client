import type { Metadata } from "next";

import { PublicDonations } from "@/components/donations/public-donations";

export const metadata: Metadata = {
  title: "Donation requests",
  description: "Browse open blood donation requests.",
};

export default function DonationsPage() {
  return <PublicDonations />;
}
