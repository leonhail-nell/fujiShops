import { useMutation, useQueryClient } from "@tanstack/react-query";
import { register } from "@/api/auth/register";
import { queryKeys } from "@/api/queryClient";

export function useRegister() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: register,
    onSuccess: (user) => {
      qc.setQueryData(queryKeys.me, user);
      qc.invalidateQueries({ queryKey: queryKeys.cart });
    },
  });
}
