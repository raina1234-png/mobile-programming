import { SymbolView } from "expo-symbols";
import { Tabs } from "expo-router";

import { useColorScheme } from "../../src/components/useColorScheme";
import { useClientOnlyValue } from "../../src/components/useClientOnlyValue";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const activeTint = colorScheme === "dark" ? "#60A5FA" : "#2563EB";

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: activeTint,
        headerShown: useClientOnlyValue(false, true),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Buku Harian",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: "book.closed",
                android: "menu_book",
                web: "book",
              }}
              tintColor={color}
              size={26}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          title: "Tambah Diary",
          tabBarIcon: ({ color }) => (
            <SymbolView
              name={{
                ios: "plus.circle",
                android: "add_circle",
                web: "add_circle",
              }}
              tintColor={color}
              size={26}
            />
          ),
        }}
      />
    </Tabs>
  );
}