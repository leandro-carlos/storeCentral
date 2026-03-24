import { Pressable, StyleSheet, View } from "react-native";
import { theme } from "@/theme";
import type { Product } from "@/types/products";
import { formatCurrencyFromCents } from "@/utils/currency";
import { AppCard } from "./AppCard";
import { AppText } from "./AppText";

interface Props {
  product: Product;
  onPress: () => void;
}

export function ProductCard({ product, onPress }: Props) {
  return (
    <Pressable onPress={onPress}>
      <AppCard style={styles.card}>
        <View style={styles.row}>
          <AppText variant="subtitle" weight="bold" style={styles.flex}>
            {product.name}
          </AppText>
          <AppText weight="bold" color={theme.colors.primary}>
            {formatCurrencyFromCents(product.priceInCents)}
          </AppText>
        </View>
        <AppText color={theme.colors.textSecondary}>{product.category}</AppText>
      </AppCard>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: theme.spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },
  flex: {
    flex: 1,
  },
});
