import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: "#264653" }}>
      <Tabs.Screen
        name="home"
        options={{ title: "Home" }}
      />
      <Tabs.Screen
        name="stores"
        options={{ title: "Lojas" }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: "Config" }}
      />
    </Tabs>
  );
}
