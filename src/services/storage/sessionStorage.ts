import * as SecureStore from "expo-secure-store";
import type { AuthSession } from "@/types/auth";

const SESSION_TOKEN_KEY = "store-central_token";
const SESSION_USER_KEY = "store-central_user";

export async function persistSession(session: AuthSession) {
  await Promise.all([
    SecureStore.setItemAsync(SESSION_TOKEN_KEY, session.token),
    SecureStore.setItemAsync(SESSION_USER_KEY, JSON.stringify(session.user)),
  ]);
}

export async function readSession(): Promise<AuthSession | null> {
  const [token, user] = await Promise.all([
    SecureStore.getItemAsync(SESSION_TOKEN_KEY),
    SecureStore.getItemAsync(SESSION_USER_KEY),
  ]);

  if (!token || !user) {
    return null;
  }

  try {
    return {
      token,
      user: JSON.parse(user),
    };
  } catch {
    await clearSessionStorage();
    return null;
  }
}

export async function clearSessionStorage() {
  await Promise.all([
    SecureStore.deleteItemAsync(SESSION_TOKEN_KEY),
    SecureStore.deleteItemAsync(SESSION_USER_KEY),
  ]);
}
