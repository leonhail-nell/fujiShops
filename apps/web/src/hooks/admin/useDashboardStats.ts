import { useQuery } from "@tanstack/react-query";
import { fetchDashboardStats } from "@/api/admin/dashboardStats";
import { queryKeys } from "@/api/queryClient";

export function useDashboardStats() {
  return useQuery({
    queryKey: queryKeys.adminStats,
    queryFn: fetchDashboardStats,
    staleTime: 60_000,
  });
}
