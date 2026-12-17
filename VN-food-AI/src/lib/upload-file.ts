import { MIME_BY_EXT } from "@/types/image";
import * as FileSystem from "expo-file-system";
import { Platform } from "react-native";

/**
 * Build a multipart-compatible image payload for both Web (real File/Blob)
 * and React Native native ({ uri, name, type }).
 */
export async function buildImageUploadFile(uri: string): Promise<File | Blob> {
  const ext = uri.split("?")[0].split(".").pop()?.toLowerCase();
  const fallbackMime = (ext && MIME_BY_EXT[ext]) || "image/jpeg";
  const rawName = uri.split("/").pop()?.split("?")[0] || "food-image.jpg";

  if (Platform.OS === "web") {
    const response = await fetch(uri);
    const blob = await response.blob();
    const mime = blob.type || fallbackMime;
    const fileExt = mime.split("/")[1]?.replace("jpeg", "jpg") || "jpg";
    const hasUsableName =
      rawName.includes(".") &&
      !uri.startsWith("data:") &&
      !uri.startsWith("blob:");
    const filename = hasUsableName ? rawName : `food-image.${fileExt}`;
    return new File([blob], filename, { type: mime });
  }

  const info = new FileSystem.File(uri).info();
  if (!info.exists) {
    throw new Error("Không thể đọc ảnh");
  }

  return {
    uri,
    name: rawName,
    type: fallbackMime,
  } as unknown as Blob;
}
