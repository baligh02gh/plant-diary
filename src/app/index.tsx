import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Button,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import PlantCard from "../components/PlantCard";
import { usePlants } from "../context/PlantsContext";

export default function HomeScreen() {
  const { plants, loading, addPlant } = usePlants();
  const router = useRouter();

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading your plants...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={plants}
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

      {/* TEMPORARY: remove when the add form works */}
      <Button
        title="Add test plant (needs water)"
        onPress={() =>
          addPlant({
            id: Date.now().toString(),
            name: "Test cactus",
            place: "Bedroom window",
            everyDays: 7,
            lastWatered: Date.now() - 10 * 24 * 60 * 60 * 1000,
            photoUri: null,
          })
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