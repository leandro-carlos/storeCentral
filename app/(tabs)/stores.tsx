import { StyleSheet, Text, View } from "react-native";

export default function StoresScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lojas</Text>
      <Text style={styles.description}>
        Placeholder para a listagem ou gestao de lojas.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    backgroundColor: "#eef6f2",
  },
  title: {
    marginBottom: 12,
    fontSize: 30,
    fontWeight: "700",
    color: "#1f1f1f",
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    color: "#55606d",
  },
});
