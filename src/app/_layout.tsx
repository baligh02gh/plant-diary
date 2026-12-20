import {
  BricolageGrotesque_400Regular,
  BricolageGrotesque_600SemiBold,
  BricolageGrotesque_700Bold,
  useFonts,
} from "@expo-google-fonts/bricolage-grotesque";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable } from "react-native";
import { fonts } from "../constants/typography";
import { PlantsProvider } from "../context/PlantsContext";
import { ThemeProvider, useTheme } from "../context/ThemeContext";

function ThemedStack() {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
          headerTintColor: colors.text,
          headerTitleStyle: { fontFamily: fonts.bold, fontSize: 22 },
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "My plants",
            headerRight: () => (
              <Pressable onPress={toggleTheme} hitSlop={10}>
                <Ionicons
                  name={isDark ? "sunny-outline" : "moon-outline"}
                  size={24}
                  color={colors.text}
                />
              </Pressable>
            ),
          }}
        />
        <Stack.Screen name="add" options={{ title: "Add a plant" }} />
        <Stack.Screen name="plant/[id]" options={{ title: "Plant" }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    BricolageGrotesque_400Regular,
    BricolageGrotesque_600SemiBold,
    BricolageGrotesque_700Bold,
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemeProvider>
      <PlantsProvider>
        <ThemedStack />
      </PlantsProvider>
    </ThemeProvider>
  );
}