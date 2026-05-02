import type { Address, Order } from "@fujishops/shared-types";
import { apiClient, unwrap } from "@/api/client";

export interface PlaceOrderInput {
  shippingAddress: Address;
  billingAddress?: Address;
  paymentMethod: "card" | "paypal";
  paymentToken?: string;
  shippingMethod: "standard" | "express";
  couponCode?: string;
  notes?: string;
}

export async function placeOrder(input: PlaceOrderInput): Promise<Order> {
  const res = await apiClient.post<{ data: Order }>("/api/place-order", input);
  return unwrap(res);
}
