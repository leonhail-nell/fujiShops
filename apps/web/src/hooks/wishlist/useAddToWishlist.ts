import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addToWishlist } from "@/api/wishlist/addToWishlist";
import { queryKeys } from "@/api/queryClient";

export function useAddToWishlist() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: addToWishlist,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.wishlist }),
  });
}
