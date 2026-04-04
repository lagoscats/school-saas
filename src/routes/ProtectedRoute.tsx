import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const ProtectedRoute = ({ children, requiredRoles }: any) => {
  const { user, roles, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  // 🔥 If no user → ALWAYS kick out
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 🔥 Role protection
  if (
    requiredRoles &&
    !requiredRoles.some((role: string) => roles.includes(role))
  ) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;