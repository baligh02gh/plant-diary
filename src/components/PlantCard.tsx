import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../constants/colors";
import { useColors } from "../hooks/useColors";
import { Plant } from "../types/plant";
import { needsWater } from "../utils/watering";

type PlantCardProps = {
  plant: Plant;
  onPress: () => void;
};

export default function PlantCard({ plant, onPress }: PlantCardProps) {
  const colors = useColors();
  const styles = createStyles(colors);

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Text>🌱</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name}>{plant.name}</Text>
        <Text style={styles.place}>{plant.place}</Text>
        {needsWater(plant) && <Text style={styles.thirsty}>Needs water</Text>}
      </View>
    </Pressable>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    card: {
      flexDirection: "row",
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 12,
      alignItems: "center",
    },
    photo: { width: 64, height: 64, borderRadius: 8 },
    noPhoto: {
      backgroundColor: colors.placeholder,
      justifyContent: "center",
      alignItems: "center",
    },
    info: { marginLeft: 12, flex: 1 },
    name: { fontSize: 18, fontWeight: "600", color: colors.text },
    place: { color: colors.mutedText, marginTop: 2 },
    thirsty: { color: colors.danger, fontWeight: "600", marginTop: 4 },
  });