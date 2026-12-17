import type { Metadata } from "next";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { DonorSearch } from "@/components/directory/donor-search";

export const metadata: Metadata = {
  title: "Find donors",
  description: "Search verified blood donors by group and location.",
};

export default function DonorsPage() {
  return (
    <ProtectedRoute>
      <DonorSearch />
    </ProtectedRoute>
  );
}
