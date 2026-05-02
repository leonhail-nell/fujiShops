import { useQuery } from "@tanstack/react-query";
import { listWishlist } from "@/api/wishlist/listWishlist";
import { queryKeys } from "@/api/queryClient";
import { useMe } from "@/hooks/auth/useMe";

export function useListWishlist() {
  const { data: user } = useMe();
  return useQuery({
    queryKey: queryKeys.wishlist,
    queryFn: listWishlist,
    enabled: !!user,
  });
}
