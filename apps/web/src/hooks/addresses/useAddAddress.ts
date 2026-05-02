import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addAddress } from "@/api/addresses/addAddress";
import { queryKeys } from "@/api/queryClient";

export function useAddAddress() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: addAddress,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.addresses }),
  });
}
