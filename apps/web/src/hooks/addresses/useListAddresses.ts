import { useQuery } from "@tanstack/react-query";
import { listAddresses } from "@/api/addresses/listAddresses";
import { queryKeys } from "@/api/queryClient";

export function useListAddresses() {
  return useQuery({
    queryKey: queryKeys.addresses,
    queryFn: listAddresses,
  });
}
