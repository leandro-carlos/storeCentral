import { StyleSheet, View } from "react-native";
import { theme } from "@/theme";
import { AppButton } from "./AppButton";
import { AppText } from "./AppText";

interface Props {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ title, description, actionLabel, onAction }: Props) {
  return (
    <View style={styles.container}>
      <AppText variant="subtitle" weight="bold">
        {title}
      </AppText>
      <AppText color={theme.colors.textSecondary} style={styles.center}>
        {description}
      </AppText>
      {actionLabel && onAction ? (
        <AppButton onPress={onAction} title={actionLabel} />
      ) : null}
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
