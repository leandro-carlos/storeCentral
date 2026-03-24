import { StyleSheet, View } from "react-native";
import { theme } from "@/theme";
import { AppButton } from "./AppButton";
import { AppText } from "./AppText";

interface Props {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
}

export function PaginationControls({ page, totalPages, onPrev, onNext }: Props) {
  return (
    <View style={styles.container}>
      <AppButton disabled={page <= 1} onPress={onPrev} title="Anterior" variant="secondary" />
      <AppText>
        Pagina {page} de {Math.max(totalPages, 1)}
      </AppText>
      <AppButton
        disabled={page >= totalPages}
        onPress={onNext}
        title="Proxima"
        variant="secondary"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: theme.spacing.md,
  },
});
