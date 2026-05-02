import type { OrderTotals } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export interface PreviewCheckoutInput {
  shippingMethod: "standard" | "express";
  couponCode?: string;
}

export async function previewCheckout(
  input: PreviewCheckoutInput,
): Promise<OrderTotals> {
  const res = await apiClient.post<{ data: OrderTotals }>(
    "/api/preview-checkout",
    input,
  );
  return unwrap(res);
}
