import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "My plants" }} />
      <Stack.Screen name="add" options={{ title: "Add a plant" }} />
      <Stack.Screen name="plant/[id]" options={{ title: "Plant" }} />
    </Stack>
  );
}