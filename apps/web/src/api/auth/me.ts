import type { User } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export async function fetchMe(): Promise<User | null> {
  try {
    const res = await apiClient.post<{ data: User }>("/api/me");
    return unwrap(res);
  } catch (err: unknown) {
    const status = (err as { response?: { status?: number } })?.response?.status;
    if (status === 401 || status === 419) return null;
    throw err;
  }
}
