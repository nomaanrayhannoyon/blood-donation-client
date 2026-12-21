import { describe, expect, it } from "vitest";

import { buildDonationRequestPdf } from "./pdf";
import type { DonationRequestDetail } from "@/types/donation";

const request: DonationRequestDetail = {
  id: "64a1b2c3d4e5f60718293a4b",
  requester: {
    name: "Jane Doe",
    email: "jane@example.com",
    phone: "01711111111",
    bloodGroup: "O+",
  },
  recipientName: "John Smith",
  district: "Dhaka",
  upazila: "Dhamrai",
  bloodGroup: "O+",
  donationDate: "2026-12-25T00:00:00.000Z",
  donationTime: "10:00",
  hospital: "City Hospital",
  address: "12 Example Road, Dhaka",
  message: "Please bring ID",
  status: "pending",
  createdAt: "2026-12-20T00:00:00.000Z",
  updatedAt: "2026-12-20T00:00:00.000Z",
};

describe("donation request PDF", () => {
  it("builds a valid single-page PDF with the real request data", () => {
    const bytes = buildDonationRequestPdf(request);
    const text = new TextDecoder().decode(bytes);

    expect(text.startsWith("%PDF-1.4")).toBe(true);
    expect(text).toContain("/Type /Catalog");
    expect(text).toContain("%%EOF");
    expect(text).toContain("Recipient: John Smith");
    expect(text).toContain("Blood group: O+");
    expect(text).toContain("Hospital: City Hospital");
    expect(text).toContain("Email: jane@example.com");
    expect(text).toContain("Request ID: 64a1b2c3d4e5f60718293a4b");
  });

  it("escapes PDF control characters", () => {
    const bytes = buildDonationRequestPdf({
      ...request,
      recipientName: "A (B) \\ C",
    });
    const text = new TextDecoder().decode(bytes);
    expect(text).toContain("Recipient: A \\(B\\) \\\\ C");
  });
});
