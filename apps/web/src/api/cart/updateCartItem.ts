import type { Cart } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export interface UpdateCartItemInput {
  itemId: number;
  quantity: number;
}

export async function updateCartItem(input: UpdateCartItemInput): Promise<Cart> {
  const res = await apiClient.post<{ data: Cart }>("/api/update-cart-item", input);
  return unwrap(res);
}
