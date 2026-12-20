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
import { Colors } from "../constants/colors";
import { usePlants } from "../context/PlantsContext";
import { useColors } from "../hooks/useColors";
import { daysUntilWater, needsWater } from "../utils/watering";

export default function HomeScreen() {
  const { plants, loading } = usePlants();
  const router = useRouter();
  const colors = useColors();
  const styles = createStyles(colors);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading your plants...</Text>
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

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: colors.background },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background,
    },
    loadingText: { color: colors.text, marginTop: 8 },
    empty: {
      textAlign: "center",
      marginTop: 40,
      color: colors.mutedText,
      fontSize: 16,
    },
    addButton: {
      backgroundColor: colors.primary,
      padding: 14,
      borderRadius: 10,
      alignItems: "center",
      marginTop: 8,
    },
    addButtonText: { color: colors.onPrimary, fontSize: 16, fontWeight: "600" },
  });