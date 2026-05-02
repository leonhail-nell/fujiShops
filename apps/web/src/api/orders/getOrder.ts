import type { Order } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export async function getOrder(orderNumber: string): Promise<Order> {
  const res = await apiClient.post<{ data: Order }>("/api/get-order", { orderNumber });
  return unwrap(res);
}
