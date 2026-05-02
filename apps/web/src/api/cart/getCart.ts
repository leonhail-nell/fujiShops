import type { Cart } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export async function getCart(): Promise<Cart> {
  const res = await apiClient.post<{ data: Cart }>("/api/get-cart");
  return unwrap(res);
}
