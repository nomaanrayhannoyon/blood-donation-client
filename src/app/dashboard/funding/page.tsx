import type { Metadata } from "next";

import { FundingPanel } from "@/components/funding/funding-panel";

export const metadata: Metadata = { title: "Funding" };

export default function FundingPage() {
  return <FundingPanel />;
}
