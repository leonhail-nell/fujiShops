import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAddress } from "@/api/addresses/updateAddress";
import { queryKeys } from "@/api/queryClient";

export function useUpdateAddress() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: updateAddress,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.addresses }),
  });
}
