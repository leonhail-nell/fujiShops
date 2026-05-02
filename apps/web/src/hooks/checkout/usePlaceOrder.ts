import { useMutation, useQueryClient } from "@tanstack/react-query";
import { placeOrder } from "@/api/checkout/placeOrder";
import { queryKeys } from "@/api/queryClient";

export function usePlaceOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: placeOrder,
    onSuccess: (order) => {
      // Cart is empty on the server now; clear cache and prime the new order.
      qc.invalidateQueries({ queryKey: queryKeys.cart });
      qc.invalidateQueries({ queryKey: queryKeys.orders });
      qc.setQueryData(queryKeys.order(order.orderNumber), order);
    },
  });
}
