import type { Product } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export async function getProduct(slug: string): Promise<Product> {
  const res = await apiClient.post<{ data: Product }>("/api/get-product", { slug });
  return unwrap(res);
}
