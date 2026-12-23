import type { QueryParams } from "@/types/api";

export type HttpMethod = "GET" | "POST" | "PATCH" | "DELETE";

export interface RequestOptions {
  query?: QueryParams;
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

/** Thrown for network failures and non-2xx API responses. */
export class ApiRequestError extends Error {
  readonly status: number;
  readonly details?: unknown;
  readonly payload?: unknown;

  constructor(status: number, message: string, payload?: unknown) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.payload = payload;
    if (payload && typeof payload === "object" && "details" in payload) {
      this.details = (payload as { details?: unknown }).details;
    }
  }
}

function normalizeBaseUrl(configured: string): string {
  const url = new URL(configured);
  const path = url.pathname.replace(/\/+$/, "");

  // The API mounts every endpoint under /api. Normalise common local/deploy
  // mistakes instead of letting the browser receive a confusing 404.
  if (!path || path === "/") {
    url.pathname = "/api";
  } else if (path.endsWith("/api/api")) {
    url.pathname = path.replace(/\/api\/api$/, "/api");
  } else {
    url.pathname = path;
  }

  url.search = "";
  url.hash = "";
  return url.toString().replace(/\/+$/, "");
}

function getBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL;
  if (!configured) {
    throw new ApiRequestError(
      0,
      "NEXT_PUBLIC_API_URL is not configured. Copy .env.example to .env.local and restart the client."
    );
  }
  return normalizeBaseUrl(configured);
}

function buildUrl(path: string, query?: QueryParams): string {
  const url = new URL(path.replace(/^\/+/, ""), `${getBaseUrl()}/`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }
  }
  return url.toString();
}

async function readPayload(response: Response): Promise<unknown> {
  if (response.status === 204) return undefined;
  const text = await response.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return text;
  }
}

function errorMessage(payload: unknown, fallback: string): string {
  if (typeof payload === "string") return payload || fallback;
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    if (typeof record.message === "string") return record.message;
    if (typeof record.error === "string") return record.error;
    if (record.error && typeof record.error === "object") {
      const nested = record.error as Record<string, unknown>;
      if (typeof nested.message === "string") return nested.message;
    }
  }
  return fallback;
}

/** Unwraps `{ success: true, data }`; returns other bodies (e.g. Better Auth) as-is. */
export function unwrapResponse<T>(payload: unknown): T {
  if (payload && typeof payload === "object" && "success" in payload) {
    const record = payload as Record<string, unknown>;
    if (record.success === true && "data" in record) {
      return record.data as T;
    }
  }
  return payload as T;
}

async function request<T>(
  method: HttpMethod,
  path: string,
  options: RequestOptions = {},
  body?: unknown
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    ...options.headers,
  };

  let serializedBody: BodyInit | undefined;
  if (body !== undefined) {
    if (typeof FormData !== "undefined" && body instanceof FormData) {
      serializedBody = body;
    } else {
      headers["Content-Type"] = "application/json";
      serializedBody = JSON.stringify(body);
    }
  }

  // Build the URL outside the fetch try/catch so configuration errors (missing
  // env var, invalid URL) are not misreported as network failures.
  let url: string;
  try {
    url = buildUrl(path, options.query);
  } catch (error) {
    if (error instanceof ApiRequestError) throw error;
    throw new ApiRequestError(
      0,
      `Invalid NEXT_PUBLIC_API_URL: ${error instanceof Error ? error.message : "unknown error"}`
    );
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers,
      credentials: "include",
      body: serializedBody,
      signal: options.signal,
    });
  } catch (cause) {
    if (cause instanceof Error && cause.name === "AbortError") {
      throw new ApiRequestError(0, "Request cancelled");
    }
    const reason = cause instanceof Error ? cause.message : "unknown error";
    throw new ApiRequestError(
      0,
      `Network request failed. Check NEXT_PUBLIC_API_URL, CORS CLIENT_URL, and that the API server is running. (${reason})`
    );
  }

  const payload = await readPayload(response);
  if (!response.ok) {
    throw new ApiRequestError(
      response.status,
      errorMessage(payload, response.statusText || "Request failed"),
      payload
    );
  }

  return unwrapResponse<T>(payload);
}

export const apiClient = {
  get: <T>(path: string, options: RequestOptions = {}) =>
    request<T>("GET", path, options),
  post: <T>(path: string, body?: unknown, options: RequestOptions = {}) =>
    request<T>("POST", path, options, body),
  patch: <T>(path: string, body?: unknown, options: RequestOptions = {}) =>
    request<T>("PATCH", path, options, body),
  delete: <T>(path: string, options: RequestOptions = {}) =>
    request<T>("DELETE", path, options),
};
