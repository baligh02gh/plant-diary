import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { PlantsProvider } from "../context/PlantsContext";
import { useColors } from "../hooks/useColors";

export default function RootLayout() {
  const colors = useColors();

  return (
    <PlantsProvider>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.text,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "My plants" }} />
        <Stack.Screen name="add" options={{ title: "Add a plant" }} />
        <Stack.Screen name="plant/[id]" options={{ title: "Plant" }} />
      </Stack>
    </PlantsProvider>
  );
}