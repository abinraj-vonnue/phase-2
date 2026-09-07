import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../context/useAuth";

export function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();
    if (loading) {
        return <div>Loading..</div>;
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return <Outlet />;
}
