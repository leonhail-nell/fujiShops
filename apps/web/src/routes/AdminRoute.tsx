import { Navigate } from "react-router-dom";
import { useMe } from "@/hooks/auth/useMe";
import { LoadingState } from "@/components/common/LoadingState";

interface AdminRouteProps {
  children: React.ReactNode;
}

/**
 * Gate for admin pages. Requires `user.role === "admin"` once the real
 * backend is wired up (Spatie role on the User Resource).
 */
export function AdminRoute({ children }: AdminRouteProps) {
  const { data: user, isLoading } = useMe();

  if (isLoading) return <LoadingState fullPage label="Checking permissions…" />;

  if (!user) return <Navigate to="/login" replace state={{ from: "/admin" }} />;
  if (user.role !== "admin") return <Navigate to="/" replace />;

  return <>{children}</>;
}
