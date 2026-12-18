import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Plant } from "../types/plant";
import { needsWater } from "../utils/watering";

type PlantCardProps = {
  plant: Plant;
  onPress: () => void;
};

export default function PlantCard({ plant, onPress }: PlantCardProps) {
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

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  photo: { width: 64, height: 64, borderRadius: 8 },
  noPhoto: {
    backgroundColor: "#e6f2e6",
    justifyContent: "center",
    alignItems: "center",
  },
  info: { marginLeft: 12, flex: 1 },
  name: { fontSize: 18, fontWeight: "600" },
  place: { color: "#666", marginTop: 2 },
  thirsty: { color: "#c0392b", fontWeight: "600", marginTop: 4 },
});