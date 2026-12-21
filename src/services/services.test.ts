import { beforeEach, describe, expect, it, vi } from "vitest";

import { authService } from "./auth.service";
import { donationService } from "./donation.service";
import { fundingService } from "./funding.service";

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
