import { Stack } from "expo-router";
import { PlantsProvider } from "../context/PlantsContext";

export default function RootLayout() {
  return (
    <PlantsProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: "My plants" }} />
        <Stack.Screen name="add" options={{ title: "Add a plant" }} />
        <Stack.Screen name="plant/[id]" options={{ title: "Plant" }} />
      </Stack>
    </PlantsProvider>
  );
}