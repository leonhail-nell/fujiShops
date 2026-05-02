import { apiClient } from "@/api/client";

export async function removeFromWishlist(productId: number): Promise<void> {
  await apiClient.post("/api/remove-from-wishlist", { productId });
}
