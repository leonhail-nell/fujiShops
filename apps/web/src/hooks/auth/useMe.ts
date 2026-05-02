import { useQuery } from "@tanstack/react-query";
import { fetchMe } from "@/api/auth/me";
import { queryKeys } from "@/api/queryClient";

/**
 * Single source of truth for the signed-in user. Cached for 60s; mutations
 * (login/logout/register) invalidate this key.
 */
export function useMe() {
  return useQuery({
    queryKey: queryKeys.me,
    queryFn: fetchMe,
    staleTime: 60_000,
    refetchOnMount: false,
  });
}
