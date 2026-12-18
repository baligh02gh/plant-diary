import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>Plant page, id: {id}</Text>
    </View>
  );
}