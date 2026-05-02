import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAddress } from "@/api/addresses/deleteAddress";
import { queryKeys } from "@/api/queryClient";

export function useDeleteAddress() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: deleteAddress,
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.addresses }),
  });
}
