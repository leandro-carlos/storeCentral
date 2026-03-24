import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Configuracoes</Text>
      <Text style={styles.description}>
        Placeholder de configuracoes com saida para o fluxo publico.
      </Text>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.replace("/login")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Sair</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    backgroundColor: "#fff5ef",
  },
  title: {
    marginBottom: 12,
    fontSize: 30,
    fontWeight: "700",
    color: "#1f1f1f",
  },
  description: {
    marginBottom: 24,
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    color: "#55606d",
  },
  button: {
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 14,
    backgroundColor: "#8a5a44",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
  },
});
