import { useQuery } from "@tanstack/react-query";
import { getProduct } from "@/api/catalog/getProduct";
import { queryKeys } from "@/api/queryClient";

export function useGetProduct(slug: string | undefined) {
  return useQuery({
    queryKey: queryKeys.product(slug ?? ""),
    queryFn: () => getProduct(slug as string),
    enabled: !!slug,
    staleTime: 60_000,
  });
}
