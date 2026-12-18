import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>No plants yet.</Text>
      <Link href="/add">Add a plant</Link>
      <Link href="/plant/1">Open plant 1 (test)</Link>
    </View>
  );
}