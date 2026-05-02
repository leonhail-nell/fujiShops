import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCartItem } from "@/api/cart/updateCartItem";
import { queryKeys } from "@/api/queryClient";

export function useUpdateCartItem() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateCartItem,
    onSuccess: (cart) => qc.setQueryData(queryKeys.cart, cart),
  });
}
