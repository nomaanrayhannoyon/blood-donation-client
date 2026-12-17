import { beforeEach, describe, expect, it, vi } from "vitest";

import { apiClient, ApiRequestError, unwrapResponse } from "./api";

process.env.NEXT_PUBLIC_API_URL = "http://localhost:5000/api";

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

describe("apiClient", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("uses the configured base URL, includes cookies and unwraps data", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: { id: "abc" } }));
    vi.stubGlobal("fetch", fetchMock);

    const result = await apiClient.get<{ id: string }>("/users/me");

    expect(result.id).toBe("abc");
    expect(fetchMock.mock.calls[0][0]).toBe("http://localhost:5000/api/users/me");
    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: "GET", credentials: "include" });
  });

  it("serializes JSON bodies and appends query parameters", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: {} }));
    vi.stubGlobal("fetch", fetchMock);

    await apiClient.post("/donations", { recipientName: "Test" }, { query: { page: 2, status: "pending" } });

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("http://localhost:5000/api/donations?page=2&status=pending");
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({ "Content-Type": "application/json" });
    expect(JSON.parse(String(init.body))).toEqual({ recipientName: "Test" });
  });

  it("supports PATCH and DELETE", async () => {
    const fetchMock = vi.fn().mockImplementation(() => jsonResponse({ success: true, data: { ok: true } }));
    vi.stubGlobal("fetch", fetchMock);

    await apiClient.patch("/users/me", { name: "New" });
    await apiClient.delete("/donations/mine/1");

    expect(fetchMock.mock.calls[0][1]).toMatchObject({ method: "PATCH" });
    expect(fetchMock.mock.calls[1][1]).toMatchObject({ method: "DELETE" });
  });

  it("throws ApiRequestError with status and server message", async () => {
    vi.stubGlobal("fetch", vi.fn().mockImplementation(() => jsonResponse({ success: false, message: "Invalid district" }, 400)));

    await expect(apiClient.get("/donations")).rejects.toMatchObject({
      name: "ApiRequestError",
      status: 400,
      message: "Invalid district",
    });
  });

  it("treats network failures as ApiRequestError", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    await expect(apiClient.get("/health")).rejects.toBeInstanceOf(ApiRequestError);
  });

  it("passes non-envelope responses through unchanged", () => {
    const body = { user: { id: "1" }, session: null };
    expect(unwrapResponse(body)).toEqual(body);
  });
});
