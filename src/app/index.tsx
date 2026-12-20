import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import PlantCard from "../components/PlantCard";
import { usePlants } from "../context/PlantsContext";
import { daysUntilWater, needsWater } from "../utils/watering";

export default function HomeScreen() {
  const { plants, loading } = usePlants();
  const router = useRouter();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading your plants...</Text>
      </View>
    );
  }

  const sortedPlants = [...plants].sort((a, b) => {
    const aThirsty = needsWater(a);
    const bThirsty = needsWater(b);
    if (aThirsty !== bThirsty) {
      return aThirsty ? -1 : 1;
    }
    return daysUntilWater(a) - daysUntilWater(b);
  });

  return (
    <View style={styles.container}>
      <FlatList
        data={sortedPlants}
        keyExtractor={(plant) => plant.id}
        renderItem={({ item }) => (
          <PlantCard
            plant={item}
            onPress={() => router.push(`/plant/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>
            You have no plants yet. Add your first one!
          </Text>
        }
      />

      <Pressable style={styles.addButton} onPress={() => router.push("/add")}>
        <Text style={styles.addButtonText}>+ Add a plant</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f4f7f4" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  empty: { textAlign: "center", marginTop: 40, color: "#666", fontSize: 16 },
  addButton: {
    backgroundColor: "#2e7d32",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 8,
  },
  addButtonText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});