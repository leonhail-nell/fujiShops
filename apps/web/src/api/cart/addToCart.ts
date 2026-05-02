import type { Cart } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export interface AddToCartInput {
  productId: number;
  variantId?: number | null;
  quantity: number;
}

export async function addToCart(input: AddToCartInput): Promise<Cart> {
  const res = await apiClient.post<{ data: Cart }>("/api/add-to-cart", input);
  return unwrap(res);
}
