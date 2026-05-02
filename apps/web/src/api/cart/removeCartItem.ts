import { apiClient } from "@/api/client";

export async function removeCartItem(itemId: number): Promise<void> {
  await apiClient.post("/api/remove-cart-item", { itemId });
}
