import { MapPin, Package } from "phosphor-react-native";
import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "@/theme";
import type { Store } from "@/types/stores";
import { AppCard } from "./AppCard";
import { AppText } from "./AppText";

interface Props {
  store: Store;
  onPress: () => void;
}

export function StoreCard({ store, onPress }: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <AppText variant="subtitle" weight="bold">
          {store.name}
        </AppText>
        <View style={styles.row}>
          <MapPin color={theme.colors.textMuted} size={16} />
          <AppText color={theme.colors.textSecondary}>{store.address}</AppText>
        </View>
        <View style={styles.badge}>
          <Package color={theme.colors.primary} size={16} weight="bold" />
          <AppText color={theme.colors.primary} weight="semibold">
            {store.productsCount} produto(s)
          </AppText>
        </View>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.md,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
  },
  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    backgroundColor: "#E1F0F5",
    borderRadius: theme.radii.pill,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
});
