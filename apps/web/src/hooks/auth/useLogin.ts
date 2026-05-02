import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "@/api/auth/login";
import { queryKeys } from "@/api/queryClient";

export function useLogin() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      qc.setQueryData(queryKeys.me, user);
      // Backend just merged the guest cart into the user cart — refetch.
      qc.invalidateQueries({ queryKey: queryKeys.cart });
    },
  });
}
