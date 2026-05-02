import type { Category } from "@fujishops/shared-types";
import { apiClient } from "@/api/client";

export async function listCategories(): Promise<Category[]> {
  const res = await apiClient.post("/api/list-categories");
  return res.data.data ?? [];
}
