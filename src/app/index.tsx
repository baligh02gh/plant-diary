import { Link } from "expo-router";
import { Button, Text, View } from "react-native";
import { usePlants } from "../context/PlantsContext";

export default function HomeScreen() {
  const { plants, addPlant } = usePlants();

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text>Number of plants: {plants.length}</Text>
      {plants.map((p) => (
        <Text key={p.id}>{p.name}</Text>
      ))}
      <Button
        title="Add test plant"
        onPress={() =>
          addPlant({
            id: Date.now().toString(),
            name: "Test cactus",
            place: "Bedroom window",
            everyDays: 7,
            lastWatered: Date.now(),
            photoUri: null,
          })
        }
      />
      <Link href="/add">Add a plant</Link>
      <Link href="/plant/1">Open plant 1 (test)</Link>
    </View>
  );
}