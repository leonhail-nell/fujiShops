import type { Address } from "@fujishops/shared-types";
import { apiClient } from "@/api/client";

export async function listAddresses(): Promise<Address[]> {
  const res = await apiClient.post("/api/list-addresses");
  return res.data.data ?? [];
}
