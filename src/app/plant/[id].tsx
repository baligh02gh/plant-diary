import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    Share,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { usePlants } from "../../context/PlantsContext";
import { daysUntilWater, needsWater } from "../../utils/watering";

export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plants, waterPlant, removePlant } = usePlants();
  const router = useRouter();

  const plant = plants.find((p) => p.id === id);

  if (!plant) {
    return (
      <View style={styles.center}>
        <Text>This plant was not found.</Text>
      </View>
    );
  }

  const days = daysUntilWater(plant);
  const nextText =
    days > 0
      ? `Next watering in ${days} day${days > 1 ? "s" : ""}`
      : days === 0
      ? "Next watering: today"
      : `Late by ${-days} day${days < -1 ? "s" : ""}`;

  const share = async () => {
    try {
      await Share.share({
        message: `Look at my plant: ${plant.name} (${plant.place}). I water it every ${plant.everyDays} days.`,
      });
    } catch (error) {
      console.warn("Could not share", error);
    }
  };

  const confirmRemove = () => {
    Alert.alert(
      "Remove this plant?",
      `${plant.name} will be deleted from your list.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => {
            removePlant(plant.id);
            router.back();
          },
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.noPhoto]}>
          <Text style={styles.emoji}>🌱</Text>
        </View>
      )}

      <Text style={styles.name}>{plant.name}</Text>
      <Text style={styles.detail}>Place: {plant.place}</Text>
      <Text style={styles.detail}>Water every {plant.everyDays} days</Text>
      <Text style={styles.detail}>
        Last watered: {new Date(plant.lastWatered).toLocaleDateString()}
      </Text>
      <Text style={needsWater(plant) ? styles.thirsty : styles.detail}>
        {needsWater(plant) ? "Needs water! " : ""}
        {nextText}
      </Text>

      <Pressable style={styles.waterButton} onPress={() => waterPlant(plant.id)}>
        <Text style={styles.waterText}>Watered today</Text>
      </Pressable>
      <Pressable style={styles.shareButton} onPress={share}>
        <Text style={styles.shareText}>Share</Text>
      </Pressable>
      <Pressable style={styles.removeButton} onPress={confirmRemove}>
        <Text style={styles.removeText}>Remove</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f4f7f4", flexGrow: 1 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  photo: { width: "100%", height: 240, borderRadius: 12 },
  noPhoto: {
    backgroundColor: "#e6f2e6",
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: { fontSize: 64 },
  name: { fontSize: 26, fontWeight: "700", marginTop: 16, marginBottom: 8 },
  detail: { fontSize: 16, color: "#444", marginTop: 4 },
  thirsty: { fontSize: 16, color: "#c0392b", fontWeight: "600", marginTop: 4 },
  waterButton: {
    backgroundColor: "#2e7d32",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 24,
  },
  waterText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
  shareButton: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#2e7d32",
  },
  shareText: { color: "#2e7d32", fontSize: 16, fontWeight: "600" },
  removeButton: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#c0392b",
  },
  removeText: { color: "#c0392b", fontSize: 16, fontWeight: "600" },
});