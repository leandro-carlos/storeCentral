import { ActivityIndicator, StyleSheet, View } from "react-native";
import { theme } from "@/theme";
import { AppText } from "./AppText";

export function LoadingState({ message = "Carregando..." }: { message?: string }) {
  return (
    <View style={styles.container}>
      <ActivityIndicator color={theme.colors.primary} size="large" />
      <AppText color={theme.colors.textSecondary}>{message}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 220,
    justifyContent: "center",
    alignItems: "center",
    gap: theme.spacing.md,
  },
});
