import { apiClient } from "@/api/client";

export async function logout(): Promise<void> {
  await apiClient.post("/api/logout");
}
