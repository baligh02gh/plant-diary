import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import AppButton from "../components/AppButton";
import FormField from "../components/FormField";
import { Colors } from "../constants/colors";
import { fonts } from "../constants/typography";
import { usePlants } from "../context/PlantsContext";
import { useColors } from "../hooks/useColors";
import { savePhotoPermanently } from "../utils/photos";

export default function AddScreen() {
  const { addPlant } = usePlants();
  const router = useRouter();
  const colors = useColors();
  const styles = createStyles(colors);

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
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {photoUri && <Image source={{ uri: photoUri }} style={styles.preview} />}

      <View style={styles.row}>
        <View style={styles.half}>
          <AppButton
            label="Take a photo"
            icon="camera-outline"
            variant="secondary"
            onPress={takePhoto}
          />
        </View>
        <View style={styles.half}>
          <AppButton
            label="Gallery"
            icon="image-outline"
            variant="secondary"
            onPress={pickFromGallery}
          />
        </View>
      </View>

      {cameraMessage !== "" && (
        <Text style={styles.notice}>{cameraMessage}</Text>
      )}

      <FormField
        label="Name"
        value={name}
        onChangeText={setName}
        placeholder="Cactus"
      />
      <FormField
        label="Place"
        value={place}
        onChangeText={setPlace}
        placeholder="Bedroom window"
      />
      <FormField
        label="Water every (days)"
        value={everyDays}
        onChangeText={setEveryDays}
        keyboardType="number-pad"
      />

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <View style={styles.saveWrap}>
        <AppButton label="Save plant" icon="checkmark" onPress={save} />
      </View>
    </ScrollView>
  );
}

const createStyles = (colors: Colors) =>
  StyleSheet.create({
    container: { padding: 16, paddingBottom: 40 },
    preview: {
      width: "100%",
      height: 220,
      borderRadius: 22,
      marginBottom: 12,
      backgroundColor: colors.surfaceAlt,
    },
    row: { flexDirection: "row", gap: 10 },
    half: { flex: 1 },
    notice: {
      fontFamily: fonts.regular,
      fontSize: 14,
      color: colors.text,
      backgroundColor: colors.waterTint,
      padding: 12,
      borderRadius: 12,
      marginTop: 12,
    },
    error: {
      fontFamily: fonts.semibold,
      fontSize: 15,
      color: colors.danger,
      marginTop: 16,
    },
    saveWrap: { marginTop: 24 },
  });