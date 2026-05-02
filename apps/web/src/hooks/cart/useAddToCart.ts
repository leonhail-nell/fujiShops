import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToCart } from "@/api/cart/addToCart";
import { queryKeys } from "@/api/queryClient";

export function useAddToCart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: addToCart,
    onSuccess: (cart) => qc.setQueryData(queryKeys.cart, cart),
  });
}
