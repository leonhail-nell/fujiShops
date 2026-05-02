import { useQuery } from "@tanstack/react-query";
import { getOrder } from "@/api/orders/getOrder";
import { queryKeys } from "@/api/queryClient";

export function useGetOrder(orderNumber: string | undefined) {
  return useQuery({
    queryKey: queryKeys.order(orderNumber ?? ""),
    queryFn: () => getOrder(orderNumber as string),
    enabled: !!orderNumber,
  });
}
