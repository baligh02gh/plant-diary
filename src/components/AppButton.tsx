import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text } from "react-native";
import { Colors } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useColors } from "../hooks/useColors";

type Variant = "primary" | "secondary" | "danger";

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: keyof typeof Ionicons.glyphMap;
};

export default function AppButton({
  label,
  onPress,
  variant = "primary",
  icon,
}: AppButtonProps) {
  const colors = useColors();
  const styles = createStyles(colors);

  const textColor =
    variant === "primary"
      ? colors.onPrimary
      : variant === "danger"
      ? colors.danger
      : colors.text;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
      ]}
    >
      {icon && <Ionicons name={icon} size={20} color={textColor} />}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    base: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      paddingVertical: 15,
      borderRadius: 16,
    },
    primary: { backgroundColor: colors.primary },
    secondary: {
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    danger: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: colors.danger,
    },
    pressed: { opacity: 0.8 },
    label: { fontFamily: fonts.semibold, fontSize: 16 },
  });