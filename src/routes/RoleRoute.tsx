import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export const RoleProtectedRoute = ({ children, allowedRoles }: any) => {
  const { user, roles, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  if (!user) return <Navigate to="/login" />;

  const hasAccess = allowedRoles.some((role: string) =>
    roles?.includes(role)
  );

  if (!hasAccess) return <Navigate to="/unauthorized" />;

  return children;
};