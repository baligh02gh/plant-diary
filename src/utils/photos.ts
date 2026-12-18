import { File, Paths } from "expo-file-system";

export function savePhotoPermanently(uri: string): string {
  try {
    const extension = uri.split(".").pop()?.split("?")[0] || "jpg";
    const source = new File(uri);
    const destination = new File(
      Paths.document,
      `plant-${Date.now()}.${extension}`
    );
    source.copy(destination);
    return destination.uri;
  } catch (error) {
    console.warn("Could not copy the photo", error);
    return uri;
  }
}