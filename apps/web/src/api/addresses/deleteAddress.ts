import { apiClient } from "@/api/client";

export async function deleteAddress(id: number): Promise<void> {
  await apiClient.post("/api/delete-address", { id });
}
