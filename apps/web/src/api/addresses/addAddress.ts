import type { Address } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export async function addAddress(payload: Address): Promise<Address> {
  const res = await apiClient.post<{ data: Address }>("/api/add-address", payload);
  return unwrap(res);
}
