import { useQuery } from "@tanstack/react-query";
import { listOrders } from "@/api/orders/listOrders";
import { queryKeys } from "@/api/queryClient";

export function useListOrders() {
  return useQuery({
    queryKey: queryKeys.orders,
    queryFn: listOrders,
  });
}
