import { beforeEach, describe, expect, it, vi } from "vitest";

import { adminService } from "./admin.service";
import { authService } from "./auth.service";
import { contactService } from "./contact.service";
import { directoryService } from "./directory.service";
import { donationService } from "./donation.service";
import { fundingService } from "./funding.service";
import { siteService } from "./site.service";
import { volunteerService } from "./volunteer.service";

process.env.NEXT_PUBLIC_API_URL = "http://localhost:5000/api";

function jsonResponse(body: unknown) {
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

describe("API services", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("signUp sends all registration fields and never a confirmation field", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: { user: { id: "1" } } }));
    vi.stubGlobal("fetch", fetchMock);

    await authService.signUp({
      name: "Donor",
      email: "donor@test.com",
      password: "password123",
      image: "https://example.com/a.png",
      bloodGroup: "O+",
      district: "Dhaka",
      upazila: "Dhamrai",
    });

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("http://localhost:5000/api/auth/sign-up/email");
    expect(JSON.parse(String(init.body))).toEqual({
      name: "Donor",
      email: "donor@test.com",
      password: "password123",
      image: "https://example.com/a.png",
      bloodGroup: "O+",
      district: "Dhaka",
      upazila: "Dhamrai",
    });
  });

  it("donate and status management call the correct routes", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: { id: "1", status: "inprogress" } }));
    vi.stubGlobal("fetch", fetchMock);

    await donationService.donate("64a1b2c3d4e5f60718293a4b");
    await donationService.manageStatus("64a1b2c3d4e5f60718293a4b", "done");

    expect(fetchMock.mock.calls[0][0]).toBe("http://localhost:5000/api/donations/64a1b2c3d4e5f60718293a4b/donate");
    expect(fetchMock.mock.calls[1][0]).toBe("http://localhost:5000/api/donations/64a1b2c3d4e5f60718293a4b/status");
    expect(fetchMock.mock.calls[1][1]).toMatchObject({ method: "PATCH" });
  });

  it("funding checkout posts amount and method", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: { url: "https://checkout.test", transactionId: "tx1" } }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await fundingService.checkout({ amount: 20, method: "sslcommerz" });

    expect(result.url).toBe("https://checkout.test");
    expect(JSON.parse(String(fetchMock.mock.calls[0][1].body))).toEqual({ amount: 20, method: "sslcommerz" });
  });

  it("donor search sends blood group, district and upazila filters", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({
      success: true,
      data: { items: [], total: 0, page: 1, limit: 9 },
    }));
    vi.stubGlobal("fetch", fetchMock);

    await directoryService.searchDonors({
      page: 1,
      limit: 9,
      bloodGroup: "O+",
      district: "Dhaka",
      upazila: "Dhamrai",
    });

    expect(fetchMock.mock.calls[0][0]).toBe(
      "http://localhost:5000/api/users/donors?page=1&limit=9&bloodGroup=O%2B&district=Dhaka&upazila=Dhamrai"
    );
  });

  it("contact form posts the message to the public endpoint", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: { id: "c1", message: "Received" } }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await contactService.submit({
      name: "Jane", email: "jane@example.com", subject: "Hello", message: "How can I donate?",
    });

    expect(result.message).toBe("Received");
    expect(fetchMock.mock.calls[0][0]).toBe("http://localhost:5000/api/contact");
    expect(JSON.parse(String(fetchMock.mock.calls[0][1].body))).toEqual({
      name: "Jane", email: "jane@example.com", subject: "Hello", message: "How can I donate?",
    });
  });

  it("public stats service calls the aggregate endpoint", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({
      success: true,
      data: { donors: 5, pendingRequests: 2, totalRequests: 9, totalFunding: 40, currency: "BDT" },
    }));
    vi.stubGlobal("fetch", fetchMock);

    const stats = await siteService.publicStats();
    expect(stats.donors).toBe(5);
    expect(fetchMock.mock.calls[0][0]).toBe("http://localhost:5000/api/stats");
  });

  it("volunteer and chart services call their protected endpoints", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: { donors: 2, funding: 10, requests: 3, currency: "BDT" } }));
    vi.stubGlobal("fetch", fetchMock);

    await volunteerService.stats();
    expect(fetchMock.mock.calls[0][0]).toBe("http://localhost:5000/api/volunteer/stats");

    await adminService.charts("weekly");
    expect(fetchMock.mock.calls[1][0]).toBe("http://localhost:5000/api/admin/charts?period=weekly");
  });

  it("funding verification posts gateway field names", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: { id: "1", status: "completed" } }));
    vi.stubGlobal("fetch", fetchMock);

    await fundingService.verify({
      val_id: "VAL-1",
      tran_id: "TX-1",
      verify_key: "signed",
    });

    expect(fetchMock.mock.calls[0][0]).toBe("http://localhost:5000/api/funding/verify");
    expect(JSON.parse(String(fetchMock.mock.calls[0][1].body))).toEqual({
      val_id: "VAL-1",
      tran_id: "TX-1",
      verify_key: "signed",
    });
  });
});
