import { useQuery } from "@tanstack/react-query";
import { getCart } from "@/api/cart/getCart";
import { queryKeys } from "@/api/queryClient";
import type { Cart } from "@fujishops/shared-types";

const EMPTY_CART: Cart = { id: null, items: [], subtotal: 0, itemCount: 0 };

export function useGetCart() {
  return useQuery({
    queryKey: queryKeys.cart,
    queryFn: getCart,
    staleTime: 30_000,
    placeholderData: EMPTY_CART,
  });
}
