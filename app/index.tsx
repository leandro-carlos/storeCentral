import { Redirect } from "expo-router";
import { AppScreen } from "@/components/AppScreen";
import { LoadingState } from "@/components/LoadingState";
import { useAuthSession } from "@/hooks/useAuthSession";

export default function IndexScreen() {
  const { isAuthenticated, isBootstrapping } = useAuthSession();

  if (isBootstrapping) {
    return (
      <AppScreen scroll={false}>
        <LoadingState message="Preparando sua sessao..." />
      </AppScreen>
    );
  }

  return <Redirect href={isAuthenticated ? "/stores" : "/login"} />;
}
