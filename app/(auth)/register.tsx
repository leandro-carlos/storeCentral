import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function RegisterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cadastro</Text>
      <Text style={styles.description}>
        Placeholder de registro para validar a navegacao antes da autenticacao real.
      </Text>

      <Link href="/login" style={styles.link}>
        Voltar para login
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    backgroundColor: "#fffaf2",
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
    color: "#5d554f",
  },
  link: {
    fontSize: 16,
    fontWeight: "600",
    color: "#264653",
  },
});
