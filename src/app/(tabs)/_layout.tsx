import { Tabs } from "expo-router";
import { Text } from "react-native";
import { theme } from "../../theme";

const symbols: Record<string, string> = {
  index: "⌂",
  services: "▦",
  orders: "↻",
  wallet: "◉",
  account: "•••",
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.color.orangeDark,
        tabBarInactiveTintColor: theme.color.muted,
        tabBarStyle: {
          height: 68,
          paddingTop: 5,
          paddingBottom: 6,
          backgroundColor: theme.color.surface,
          borderTopColor: theme.color.border,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "700",
        },
        tabBarIcon: ({ color }) => (
          <Text style={{ color, fontSize: 19, fontWeight: "800" }}>
            {symbols[route.name] ?? "•"}
          </Text>
        ),
      })}
    >
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="services" options={{ title: "Services" }} />
      <Tabs.Screen name="orders" options={{ title: "Orders" }} />
      <Tabs.Screen name="wallet" options={{ title: "Wallet" }} />
      <Tabs.Screen name="account" options={{ title: "Account" }} />
    </Tabs>
  );
}
