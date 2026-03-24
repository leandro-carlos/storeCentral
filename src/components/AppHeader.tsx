import { router } from "expo-router";
import { ArrowLeft, SignOut } from "phosphor-react-native";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "@/theme";
import { AppText } from "./AppText";

interface Props {
  title: string;
  subtitle?: string;
  canGoBack?: boolean;
  rightAction?: React.ReactNode;
}

export function AppHeader({ title, subtitle, canGoBack, rightAction }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        {canGoBack ? (
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft color={theme.colors.primary} size={20} weight="bold" />
          </Pressable>
        ) : (
          <View style={styles.backPlaceholder} />
        )}

        <View style={styles.titleWrapper}>
          <AppText variant="title" weight="bold">
            {title}
          </AppText>
          {subtitle ? (
            <AppText color={theme.colors.textSecondary}>{subtitle}</AppText>
          ) : null}
        </View>

        <View style={styles.rightAction}>{rightAction}</View>
      </View>
    </View>
  );
}

export function HeaderIconButton({
  onPress,
  accessibilityLabel,
  icon = <SignOut color={theme.colors.primary} size={18} weight="bold" />,
}: {
  onPress: () => void;
  accessibilityLabel: string;
  icon?: React.ReactNode;
}) {
  return (
    <Pressable accessibilityLabel={accessibilityLabel} onPress={onPress} style={styles.backButton}>
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: theme.spacing.sm,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: theme.spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  backPlaceholder: {
    width: 40,
  },
  titleWrapper: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  rightAction: {
    minWidth: 40,
    alignItems: "flex-end",
  },
});
