import axios, { AxiosError, AxiosResponse } from "axios";

/**
 * Axios instance for the Laravel API.
 *
 * - `withCredentials: true` so the Sanctum session cookie + XSRF cookie ride
 *   along on every request. Vite's dev proxy (in vite.config.ts) forwards
 *   `/api/*` and `/sanctum/*` to localhost:8000 so cookies share an origin.
 * - The `X-XSRF-TOKEN` header is automatically populated from the cookie by
 *   Axios when `withXSRFToken: true` (Axios ≥ 1.5).
 */
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
  withCredentials: true,
  withXSRFToken: true,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  headers: {
    Accept: "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

let csrfReady: Promise<void> | null = null;

/**
 * Hit /sanctum/csrf-cookie to seed the XSRF-TOKEN cookie. Idempotent — it's
 * cached on the first call so we don't refetch needlessly.
 */
export function ensureCsrfCookie(): Promise<void> {
  if (!csrfReady) {
    csrfReady = apiClient.get("/sanctum/csrf-cookie").then(() => undefined);
  }
  return csrfReady;
}

/** Drops the cached promise so the next mutating request re-seeds the cookie. */
export function resetCsrf(): void {
  csrfReady = null;
}

apiClient.interceptors.request.use(async (config) => {
  // Mutating requests must have the XSRF cookie set first.
  if (config.method && config.method.toUpperCase() !== "GET") {
    await ensureCsrfCookie();
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // 419 means CSRF token expired — re-seed and let the caller retry.
    if (error.response?.status === 419) {
      resetCsrf();
    }
    return Promise.reject(error);
  },
);

/** Unwrap Laravel API Resource envelopes: `{ data: T }` → `T`. */
export function unwrap<T>(res: AxiosResponse<{ data: T }>): T {
  return res.data.data;
}

export interface ApiError {
  status: number;
  message: string;
  errors?: Record<string, string[]>;
}

export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0;
    const data = error.response?.data as
      | { message?: string; errors?: Record<string, string[]> }
      | undefined;
    return {
      status,
      message: data?.message ?? error.message ?? "Request failed",
      errors: data?.errors,
    };
  }
  return {
    status: 0,
    message: error instanceof Error ? error.message : "Unknown error",
  };
}
