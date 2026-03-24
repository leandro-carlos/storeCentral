import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Toast from "react-native-toast-message";
import { useAuthSession } from "@/hooks/useAuthSession";
import { queryClient } from "@/services/api/queryClient";

function BootstrapGate({ children }: { children: React.ReactNode }) {
  useAuthSession();
  return <>{children}</>;
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <BootstrapGate>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(app)" />
          </Stack>
          <Toast />
        </BootstrapGate>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
