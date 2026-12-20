import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";
import { fonts } from "../constants/typography";
import { useColors } from "../hooks/useColors";
import { Plant } from "../types/plant";
import { needsWater } from "../utils/watering";
import WaterChip from "./WaterChip";

type PlantCardProps = {
  plant: Plant;
  onPress: () => void;
};

export default function PlantCard({ plant, onPress }: PlantCardProps) {
  const colors = useColors();
  const styles = createStyles(colors);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.photoWrap}>
        {plant.photoUri ? (
          <Image source={{ uri: plant.photoUri }} style={styles.photo} />
        ) : (
          <View style={[styles.photo, styles.noPhoto]}>
            <Ionicons name="leaf-outline" size={40} color={colors.textMuted} />
          </View>
        )}
        {needsWater(plant) && (
          <View style={styles.chipSlot}>
            <WaterChip label="Needs water" />
          </View>
        )}
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {plant.name}
      </Text>
      <Text style={styles.place} numberOfLines={1}>
        {plant.place}
      </Text>
    </Pressable>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    card: { width: "48%", marginBottom: 18 },
    photoWrap: {
      aspectRatio: 1,
      borderRadius: 22,
      overflow: "hidden",
      backgroundColor: colors.surfaceAlt,
    },
    photo: { width: "100%", height: "100%" },
    noPhoto: { justifyContent: "center", alignItems: "center" },
    chipSlot: { position: "absolute", left: 8, bottom: 8 },
    name: {
      fontFamily: fonts.semibold,
      fontSize: 17,
      color: colors.text,
      marginTop: 8,
    },
    place: {
      fontFamily: fonts.regular,
      fontSize: 14,
      color: colors.textMuted,
      marginTop: 1,
    },
  });