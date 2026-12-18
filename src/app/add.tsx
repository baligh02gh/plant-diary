import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { usePlants } from "../context/PlantsContext";
import { savePhotoPermanently } from "../utils/photos";
export default function AddScreen() {
  const { addPlant } = usePlants();
  const router = useRouter();

  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [everyDays, setEveryDays] = useState("7");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [cameraMessage, setCameraMessage] = useState("");

  const takePhoto = async () => {
    setCameraMessage("");
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setCameraMessage(
        "Camera permission was refused. You can still choose a photo from the gallery, or add the plant without a photo."
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.5 });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const pickFromGallery = async () => {
    setCameraMessage("");
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.5,
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const save = () => {
    const days = Number(everyDays);

    if (name.trim() === "") {
      setError("Please enter a name for the plant.");
      return;
    }
    if (place.trim() === "") {
      setError("Please enter the place of the plant.");
      return;
    }
    if (!Number.isInteger(days) || days < 1) {
      setError("The watering frequency must be a whole number of days (1 or more).");
      return;
    }

    setError("");
    addPlant({
      id: Date.now().toString(),
      name: name.trim(),
      place: place.trim(),
      everyDays: days,
      lastWatered: Date.now(),
      photoUri: photoUri ? savePhotoPermanently(photoUri) : null,
    });
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Cactus"
      />

      <Text style={styles.label}>Place</Text>
      <TextInput
        style={styles.input}
        value={place}
        onChangeText={setPlace}
        placeholder="Bedroom window"
      />

      <Text style={styles.label}>Water every (days)</Text>
      <TextInput
        style={styles.input}
        value={everyDays}
        onChangeText={setEveryDays}
        keyboardType="number-pad"
      />

      {photoUri && <Image source={{ uri: photoUri }} style={styles.preview} />}

      <View style={styles.row}>
        <Pressable style={styles.secondaryButton} onPress={takePhoto}>
          <Text style={styles.secondaryText}>Take a photo</Text>
        </Pressable>
        <Pressable style={styles.secondaryButton} onPress={pickFromGallery}>
          <Text style={styles.secondaryText}>Gallery</Text>
        </Pressable>
      </View>

      {cameraMessage !== "" && <Text style={styles.warning}>{cameraMessage}</Text>}
      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.saveButton} onPress={save}>
        <Text style={styles.saveText}>Save the plant</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f4f7f4", flexGrow: 1 },
  label: { fontSize: 14, fontWeight: "600", marginTop: 12, marginBottom: 4 },
  input: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#d5ddd5",
  },
  preview: { width: "100%", height: 200, borderRadius: 12, marginTop: 16 },
  row: { flexDirection: "row", gap: 10, marginTop: 16 },
  secondaryButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2e7d32",
  },
  secondaryText: { color: "#2e7d32", fontWeight: "600" },
  warning: { color: "#b26a00", marginTop: 12 },
  error: { color: "#c0392b", marginTop: 12, fontWeight: "600" },
  saveButton: {
    backgroundColor: "#2e7d32",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 20,
  },
  saveText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },
});