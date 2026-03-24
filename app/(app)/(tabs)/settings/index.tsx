import { router, type Href } from "expo-router";
import { StyleSheet, View } from "react-native";
import { AppButton } from "@/components/AppButton";
import { AppCard } from "@/components/AppCard";
import { AppScreen } from "@/components/AppScreen";
import { AppText } from "@/components/AppText";
import { useAuthSession } from "@/hooks/useAuthSession";
import { theme } from "@/theme";

export default function SettingsScreen() {
  const { user, logout } = useAuthSession();

  return (
    <AppScreen title="Perfil" subtitle="Dados da sessao atual">
      <AppCard style={styles.card}>
        <AppText variant="subtitle" weight="bold">
          {user?.name}
        </AppText>
        <AppText color={theme.colors.textSecondary}>{user?.email}</AppText>
        <AppText color={theme.colors.textSecondary}>
          Perfil: {user?.role}
        </AppText>
      </AppCard>

      <View style={styles.actions}>
        <AppButton
          onPress={() => router.push("/stores" as Href)}
          title="Voltar para lojas"
          variant="secondary"
        />
        <AppButton
          onPress={() => void logout()}
          title="Sair"
          variant="danger"
        />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.md,
  },
  actions: {
    gap: theme.spacing.md,
  },
});
