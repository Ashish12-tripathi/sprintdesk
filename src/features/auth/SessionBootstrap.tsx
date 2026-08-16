import { useEffect } from "react";
import { getCurrentUser } from "./api";
import { useAuthStore } from "./authStore";
import { refreshAccessToken } from "../../lib/api";
import { getRefreshToken } from "../../lib/storage";

export function SessionBootstrap() {
  const { accessToken, refreshToken, setUser, setHydrated, logout } =
    useAuthStore();

  useEffect(() => {
    let cancelled = false;
    const validate = async () => {
      const storedRefresh = refreshToken || getRefreshToken();
      if (!accessToken && !storedRefresh) {
        if (!cancelled) setHydrated(true);
        return;
      }
      try {
        if (accessToken) {
          const user = await getCurrentUser();
          if (!cancelled) setUser(user);
        } else {
          const token = await refreshAccessToken();
          if (!token) throw new Error("refresh failed");
          const user = await getCurrentUser();
          if (!cancelled) setUser(user);
        }
      } catch {
        if (!cancelled) logout();
      } finally {
        if (!cancelled) setHydrated(true);
      }
    };
    validate();
    return () => {
      cancelled = true;
    };
  }, []); // initial session check only

  return null;
}
