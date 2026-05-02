import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeFromWishlist } from "@/api/wishlist/removeFromWishlist";
import { queryKeys } from "@/api/queryClient";

export function useRemoveFromWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.wishlist }),
  });
}
