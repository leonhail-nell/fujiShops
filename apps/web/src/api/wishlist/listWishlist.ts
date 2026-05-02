import type { Product } from "@fujishops/shared-types";
import { apiClient } from "@/api/client";

export async function listWishlist(): Promise<Product[]> {
  const res = await apiClient.post("/api/list-wishlist");
  return res.data.data ?? [];
}
