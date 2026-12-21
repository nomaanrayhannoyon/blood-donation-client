import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/donation.service", () => ({
  donationService: { listPublic: vi.fn() },
}));

import { FeaturedSection } from "./featured-section";
import { donationService } from "@/services/donation.service";
import type { DonationRequest } from "@/types/donation";

const request: DonationRequest = {
  id: "64a1b2c3d4e5f60718293a4b",
  requester: { name: "Jane Doe", phone: "01711111111", bloodGroup: "O+" },
  recipientName: "John Smith",
  district: "Dhaka",
  upazila: "Dhamrai",
  bloodGroup: "O+",
  donationDate: "2026-12-25T00:00:00.000Z",
  donationTime: "10:00",
  hospital: "City Hospital",
  address: "12 Example Road",
  message: null,
  status: "pending",
  createdAt: "2026-12-20T00:00:00.000Z",
};

describe("FeaturedSection", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders real open requests from the API", async () => {
    vi.mocked(donationService.listPublic).mockResolvedValue({
      items: [request],
      total: 1,
      page: 1,
      limit: 3,
    });

    render(<FeaturedSection />);

    expect(await screen.findByText("John Smith")).toBeInTheDocument();
    expect(screen.getByText("City Hospital, 12 Example Road")).toBeInTheDocument();
    expect(donationService.listPublic).toHaveBeenCalledWith({ page: 1, limit: 3 });
  });

  it("shows an empty state when there are no open requests", async () => {
    vi.mocked(donationService.listPublic).mockResolvedValue({
      items: [],
      total: 0,
      page: 1,
      limit: 3,
    });

    render(<FeaturedSection />);

    expect(await screen.findByText("No open requests")).toBeInTheDocument();
  });
});
