import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Alert,
  Image,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import AppButton from "../../components/AppButton";
import WaterChip from "../../components/WaterChip";
import { Colors } from "../../constants/colors";
import { fonts } from "../../constants/typography";
import { usePlants } from "../../context/PlantsContext";
import { useColors } from "../../hooks/useColors";
import { daysUntilWater, needsWater } from "../../utils/watering";

export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plants, waterPlant, removePlant } = usePlants();
  const router = useRouter();
  const colors = useColors();
  const styles = createStyles(colors);

  const plant = plants.find((p) => p.id === id);

  if (!plant) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>This plant no longer exists.</Text>
      </View>
    );
  }

  const days = daysUntilWater(plant);
  const nextText =
    days > 0
      ? `In ${days} day${days > 1 ? "s" : ""}`
      : days === 0
      ? "Today"
      : `${-days} day${days < -1 ? "s" : ""} late`;

  const rows = [
    { label: "Place", value: plant.place },
    { label: "Watering", value: `Every ${plant.everyDays} days` },
    {
      label: "Last watered",
      value: new Date(plant.lastWatered).toLocaleDateString(),
    },
    { label: "Next watering", value: nextText },
  ];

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
          <Ionicons name="leaf-outline" size={64} color={colors.textMuted} />
        </View>
      )}

      <Text style={styles.name}>{plant.name}</Text>
      {needsWater(plant) && <WaterChip label="Needs water" />}

      <View style={styles.details}>
        {rows.map((row) => (
          <View key={row.label} style={styles.detailRow}>
            <Text style={styles.detailLabel}>{row.label}</Text>
            <Text style={styles.detailValue}>{row.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        <AppButton
          label="Watered today"
          icon="water"
          onPress={() => waterPlant(plant.id)}
        />
        <AppButton
          label="Share"
          icon="share-outline"
          variant="secondary"
          onPress={share}
        />
        <AppButton
          label="Remove"
          icon="trash-outline"
          variant="danger"
          onPress={confirmRemove}
        />
      </View>
    </ScrollView>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    container: { padding: 16, paddingBottom: 40 },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background,
    },
    notFound: {
      fontFamily: fonts.regular,
      fontSize: 16,
      color: colors.textMuted,
    },
    photo: {
      width: "100%",
      height: 300,
      borderRadius: 26,
      backgroundColor: colors.surfaceAlt,
    },
    noPhoto: { justifyContent: "center", alignItems: "center" },
    name: {
      fontFamily: fonts.bold,
      fontSize: 30,
      color: colors.text,
      marginTop: 18,
      marginBottom: 8,
    },
    details: { marginTop: 18 },
    detailRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
    },
    detailLabel: {
      fontFamily: fonts.regular,
      fontSize: 16,
      color: colors.textMuted,
    },
    detailValue: {
      fontFamily: fonts.semibold,
      fontSize: 16,
      color: colors.text,
      flexShrink: 1,
      textAlign: "right",
      marginLeft: 16,
    },
    actions: { gap: 10, marginTop: 28 },
  });