import type { Address } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export interface UpdateAddressInput extends Address {
  id: number;
}

export async function updateAddress(payload: UpdateAddressInput): Promise<Address> {
  const res = await apiClient.post<{ data: Address }>("/api/update-address", payload);
  return unwrap(res);
}
