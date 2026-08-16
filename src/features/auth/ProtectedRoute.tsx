import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "./authStore";

export function ProtectedRoute() {
  const { accessToken, hydrated } = useAuthStore();
  const location = useLocation();
  if (!hydrated)
    return (
      <div className="grid min-h-screen place-items-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
          <p className="mt-3 text-sm text-white/60">Validating session…</p>
        </div>
      </div>
    );
  if (!accessToken)
    return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}
