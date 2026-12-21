import type { Metadata } from "next";

import { DonorSearch } from "@/components/directory/donor-search";

export const metadata: Metadata = {
  title: "Find donors",
  description: "Search verified blood donors by group and location.",
};

export default function DonorsPage() {
  return <DonorSearch />;
}
