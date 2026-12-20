import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useColors } from "../hooks/useColors";

type WaterChipProps = {
  label: string;
};

export default function WaterChip({ label }: WaterChipProps) {
  const colors = useColors();
  const styles = createStyles(colors);

  return (
    <View style={styles.chip}>
      <Ionicons name="water" size={14} color={colors.onWater} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    chip: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      backgroundColor: colors.water,
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 999,
      alignSelf: "flex-start",
    },
    label: { fontFamily: fonts.semibold, fontSize: 13, color: colors.onWater },
  });