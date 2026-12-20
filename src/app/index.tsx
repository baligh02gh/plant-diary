import { Ionicons } from "@expo/vector-icons";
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
import { fonts } from "../constants/typography";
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

  const thirstyCount = plants.filter(needsWater).length;
  const summary =
    thirstyCount === 0
      ? "Every plant is watered"
      : `${thirstyCount} of ${plants.length} ${
          plants.length === 1 ? "plant needs" : "plants need"
        } water`;

  return (
    <View style={styles.container}>
      <FlatList
        data={sortedPlants}
        keyExtractor={(plant) => plant.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
                ListHeaderComponent={
          plants.length > 0 ? <Text style={styles.summary}>{summary}</Text> : undefined
        }
        renderItem={({ item }) => (
          <PlantCard
            plant={item}
            onPress={() => router.push(`/plant/${item.id}`)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="leaf-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>No plants yet</Text>
            <Text style={styles.emptyText}>
              Add your first plant to track when it needs water.
            </Text>
          </View>
        }
      />

      <Pressable style={styles.fab} onPress={() => router.push("/add")}>
        <Ionicons name="add" size={22} color={colors.onPrimary} />
        <Text style={styles.fabText}>Add plant</Text>
      </Pressable>
    </View>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    container: { flex: 1 },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background,
    },
    loadingText: {
      fontFamily: fonts.regular,
      color: colors.text,
      marginTop: 8,
    },
    listContent: { paddingHorizontal: 16, paddingBottom: 110 },
    row: { justifyContent: "space-between" },
    summary: {
      fontFamily: fonts.regular,
      fontSize: 16,
      color: colors.textMuted,
      marginBottom: 16,
    },
    emptyBox: { alignItems: "center", marginTop: 80, paddingHorizontal: 24 },
    emptyTitle: {
      fontFamily: fonts.bold,
      fontSize: 22,
      color: colors.text,
      marginTop: 12,
    },
    emptyText: {
      fontFamily: fonts.regular,
      fontSize: 16,
      color: colors.textMuted,
      textAlign: "center",
      marginTop: 6,
    },
    fab: {
      position: "absolute",
      right: 20,
      bottom: 28,
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      backgroundColor: colors.primary,
      paddingVertical: 14,
      paddingHorizontal: 20,
      borderRadius: 999,
      elevation: 3,
    },
    fabText: {
      fontFamily: fonts.semibold,
      fontSize: 16,
      color: colors.onPrimary,
    },
  });