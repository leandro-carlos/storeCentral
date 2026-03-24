import { Redirect, Stack } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { LoadingState } from "@/components/LoadingState";
import { useAuthSession } from "@/hooks/useAuthSession";

export default function AppLayout() {
  const { isAuthenticated, isBootstrapping } = useAuthSession();

  if (isBootstrapping) {
    return (
      <AppScreen scroll={false}>
        <LoadingState message="Carregando area autenticada..." />
      </AppScreen>
    );
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="stores/form" />
      <Stack.Screen name="stores/[storeId]/index" />
      <Stack.Screen name="stores/[storeId]/products/index" />
      <Stack.Screen name="stores/[storeId]/products/form" />
    </Stack>
  );
}
