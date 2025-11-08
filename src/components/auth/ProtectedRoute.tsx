import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: string;
}

export function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { user, loading, hasRole, isActive, isPending } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate("/login");
      } else if (isPending) {
        navigate("/login?error=pending");
      } else if (!isActive) {
        navigate("/login?error=inactive");
      } else if (requiredRole && !hasRole(requiredRole)) {
        navigate("/login?error=unauthorized");
      }
    }
  }, [user, loading, hasRole, isActive, isPending, requiredRole, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user || !isActive) return null;
  if (requiredRole && !hasRole(requiredRole)) return null;

  return <>{children}</>;
}
