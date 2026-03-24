import { Tabs } from "expo-router";
import { Buildings, GearSix } from "phosphor-react-native";
import { theme } from "@/theme";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
      }}
    >
      <Tabs.Screen
        name="stores/index"
        options={{
          title: "Lojas",
          tabBarIcon: ({ color, size }) => <Buildings color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="settings/index"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => <GearSix color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
