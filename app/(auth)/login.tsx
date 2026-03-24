import { Link, router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>StoreCentral</Text>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.description}>
        Tela placeholder para validar o fluxo inicial com Expo Router.
      </Text>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.replace("/home")}
        style={[styles.button, styles.primaryButton]}
      >
        <Text style={styles.primaryButtonText}>Entrar no app</Text>
      </Pressable>

      <Link href="/register" style={styles.link}>
        Ir para cadastro
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#f4f1ea",
  },
  eyebrow: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 1,
    textTransform: "uppercase",
    color: "#8a5a44",
  },
  title: {
    marginBottom: 12,
    fontSize: 32,
    fontWeight: "700",
    color: "#1f1f1f",
  },
  description: {
    marginBottom: 24,
    fontSize: 16,
    lineHeight: 24,
    color: "#4f4a45",
  },
  button: {
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },
  primaryButton: {
    marginBottom: 16,
    backgroundColor: "#264653",
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#ffffff",
  },
  link: {
    fontSize: 16,
    fontWeight: "600",
    color: "#8a5a44",
  },
});
