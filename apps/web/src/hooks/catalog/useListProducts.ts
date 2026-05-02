import { useQuery } from "@tanstack/react-query";
import { listProducts, type ListProductsInput } from "@/api/catalog/listProducts";
import { queryKeys } from "@/api/queryClient";

export function useListProducts(input: ListProductsInput = {}) {
  return useQuery({
    queryKey: queryKeys.products(input),
    queryFn: () => listProducts(input),
    staleTime: 60_000,
  });
}
