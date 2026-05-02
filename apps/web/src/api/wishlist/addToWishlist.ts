import { apiClient } from "@/api/client";

export async function addToWishlist(productId: number): Promise<void> {
  await apiClient.post("/api/add-to-wishlist", { productId });
}
