import { Screen } from "@/library";
import useStores from "@/viewControllers/useStores";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function StoresScreen() {
  const { handleGetAllStores } = useStores();
  return (
    <Screen>
      <FlatList
        data={handleGetAllStores.data?.data.items}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.container}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.description}>{item.address}</Text>
          </View>
        )}
      />
    </Screen>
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
