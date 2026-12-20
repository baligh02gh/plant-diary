import { useColorScheme } from "react-native";
import { Colors, darkColors, lightColors } from "../constants/colors";

export function useColors(): Colors {
  const scheme = useColorScheme();
  return scheme === "dark" ? darkColors : lightColors;
}