import { Redirect, Stack } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { LoadingState } from "@/components/LoadingState";
import { useAuthSession } from "@/hooks/useAuthSession";

export default function AuthLayout() {
  const { isAuthenticated, isBootstrapping } = useAuthSession();

  if (isBootstrapping) {
    return (
      <AppScreen scroll={false}>
        <LoadingState message="Validando sessao..." />
      </AppScreen>
    );
  }

  if (isAuthenticated) {
    return <Redirect href="/stores" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="contactAdmin" />
    </Stack>
  );
}
