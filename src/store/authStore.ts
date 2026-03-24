import { create } from "zustand";
import type { AuthSession, AuthUser } from "@/types/auth";
import { authService } from "@/services/api/authService";
import { registerSessionBridge } from "@/services/api/sessionBridge";
import {
  clearSessionStorage,
  persistSession,
  readSession,
} from "@/services/storage/sessionStorage";
import { queryClient } from "@/services/api/queryClient";

type AuthStatus = "idle" | "bootstrapping" | "authenticated" | "unauthenticated";

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  status: AuthStatus;
  bootstrap: () => Promise<void>;
  setSession: (session: AuthSession, shouldPersist?: boolean) => Promise<void>;
  clearSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  status: "idle",
  bootstrap: async () => {
    if (get().status === "bootstrapping") {
      return;
    }

    set({ status: "bootstrapping" });
    const savedSession = await readSession();

    if (!savedSession) {
      set({ token: null, user: null, status: "unauthenticated" });
      return;
    }

    set({
      token: savedSession.token,
      user: savedSession.user,
      status: "authenticated",
    });

    try {
      const user = await authService.me();
      await get().setSession({ token: savedSession.token, user }, true);
    } catch {
      await get().clearSession();
    }
  },
  setSession: async (session, shouldPersist = true) => {
    set({
      token: session.token,
      user: session.user,
      status: "authenticated",
    });

    if (shouldPersist) {
      await persistSession(session);
    }
  },
  clearSession: async () => {
    await clearSessionStorage();
    queryClient.clear();
    set({
      token: null,
      user: null,
      status: "unauthenticated",
    });
  },
}));

registerSessionBridge({
  getToken: () => useAuthStore.getState().token,
  onUnauthorized: () => useAuthStore.getState().clearSession(),
});
