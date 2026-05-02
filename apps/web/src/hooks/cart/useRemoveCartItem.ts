import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeCartItem } from "@/api/cart/removeCartItem";
import { queryKeys } from "@/api/queryClient";

export function useRemoveCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: removeCartItem,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.cart }),
  });
}
