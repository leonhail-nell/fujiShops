import type { PaginationMeta, Product } from "@fujishops/shared-types";
import { apiClient } from "@/api/client";

export interface ListProductsInput {
  q?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  sort?: "featured" | "price-asc" | "price-desc" | "rating" | "newest";
  page?: number;
  perPage?: number;
}

export interface ListProductsResponse {
  data: Product[];
  meta: { pagination: PaginationMeta };
}

export async function listProducts(
  input: ListProductsInput = {},
): Promise<ListProductsResponse> {
  const res = await apiClient.post("/api/list-products", input);
  const { data = [], meta = {} } = res.data ?? {};
  const pagination: PaginationMeta = meta.pagination ?? {
    currentPage: meta.current_page ?? 1,
    perPage: meta.per_page ?? data.length,
    total: meta.total ?? data.length,
    lastPage: meta.last_page ?? 1,
  };
  return { data, meta: { pagination } };
}
