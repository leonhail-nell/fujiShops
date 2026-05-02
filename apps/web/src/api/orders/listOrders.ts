import type { Order } from "@fujishops/shared-types";
import { apiClient } from "@/api/client";

export async function listOrders(): Promise<Order[]> {
  const res = await apiClient.post("/api/list-orders");
  return res.data.data ?? [];
}
