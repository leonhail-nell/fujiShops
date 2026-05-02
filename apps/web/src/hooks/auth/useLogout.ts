import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "@/api/auth/logout";
import { queryKeys } from "@/api/queryClient";

export function useLogout() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      qc.setQueryData(queryKeys.me, null);
      // Wipe authenticated-user-only caches; cart switches back to guest.
      qc.invalidateQueries({ queryKey: queryKeys.cart });
      qc.invalidateQueries({ queryKey: queryKeys.orders });
      qc.invalidateQueries({ queryKey: queryKeys.addresses });
      qc.invalidateQueries({ queryKey: queryKeys.wishlist });
    },
  });
}
