import { apiClient, unwrap } from "@/api/client";

export interface AdminDashboardStats {
  revenue30d: number;
  orders30d: number;
  customers: number;
  lowStock: number;
  topProducts: { id: number; name: string; sku: string; price: number; stock: number }[];
}

export async function fetchDashboardStats(): Promise<AdminDashboardStats> {
  const res = await apiClient.post<{ data: AdminDashboardStats }>(
    "/api/admin/dashboard-stats",
  );
  return unwrap(res);
}
