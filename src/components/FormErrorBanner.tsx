import { StyleSheet, View } from "react-native";
import { theme } from "@/theme";
import { AppText } from "./AppText";

export function FormErrorBanner({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <View style={styles.container}>
      <AppText color={theme.colors.error}>{message}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.radii.md,
    backgroundColor: "#FFF1EC",
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: "#FED7C3",
  },
});
