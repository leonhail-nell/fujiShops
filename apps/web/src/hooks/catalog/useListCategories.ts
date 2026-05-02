import { useQuery } from "@tanstack/react-query";
import { listCategories } from "@/api/catalog/listCategories";
import { queryKeys } from "@/api/queryClient";

export function useListCategories() {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: listCategories,
    staleTime: 5 * 60_000,
  });
}
