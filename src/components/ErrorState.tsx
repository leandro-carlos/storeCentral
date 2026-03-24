import { StyleSheet, View } from "react-native";
import { theme } from "@/theme";
import { AppButton } from "./AppButton";
import { AppText } from "./AppText";

interface Props {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: Props) {
  return (
    <View style={styles.container}>
      <AppText variant="subtitle" weight="bold">
        Algo deu errado
      </AppText>
      <AppText color={theme.colors.textSecondary} style={styles.center}>
        {message}
      </AppText>
      {onRetry ? <AppButton onPress={onRetry} title="Tentar novamente" /> : null}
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
  center: {
    textAlign: "center",
  },
});
