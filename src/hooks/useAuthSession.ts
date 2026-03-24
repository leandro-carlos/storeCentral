import { useEffect } from "react";
import { useAuthStore } from "@/store/authStore";

export function useAuthSession() {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);
  const bootstrap = useAuthStore((state) => state.bootstrap);
  const clearSession = useAuthStore((state) => state.clearSession);

  useEffect(() => {
    if (status === "idle") {
      void bootstrap();
    }
  }, [bootstrap, status]);

  return {
    token,
    user,
    status,
    isAuthenticated: status === "authenticated",
    isBootstrapping: status === "idle" || status === "bootstrapping",
    logout: clearSession,
  };
}
