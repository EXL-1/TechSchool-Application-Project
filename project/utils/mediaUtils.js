import { useAuthDetails } from "./authUtils";
import * as ImagePicker from "expo-image-picker";
import { Alert } from "react-native";

// Expo Image Picker. Expo-Image-Picker Documentation. Retrieved from https://docs.expo.dev/versions/latest/sdk/imagepicker/

// Utility function to check media permissions
export const checkMediaPermissions = async () => {
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (status !== 'granted') {
    throw new Error('Permission to access media library is required!');
  }
};

// Utility function to select a photo
export const selectPhoto = async () => {
  await checkMediaPermissions();
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.4,
  });

  if (!result.canceled && result.assets && result.assets.length > 0) {
    return result.assets[0].uri;
  } else {
    console.log("Image selector was canceled or no image was picked.");
    return null;
  }
};

// Utility function to convert URI to Blob
// This function is used to convert an image to a Blob.
export const uriToBlob = async (uri) => {
  try {
    const response = await fetch(uri);
    const blob = await response.blob();
    return blob;
  } catch (error) {
    console.error("Failed to convert URI to Blob:", error);
    throw error;
  }
};

// Utility function to validate file size
export const validateFileSize = async (fileUri, maxDataSize = 5) => {
  try {
    const response = await fetch(fileUri);
    const fileSize = parseInt(response.headers.get("content-length"), 10); 

    if (fileSize && fileSize > maxDataSize * 1024 * 1024) {
      Alert.alert(
        "File Too Large",
        `Please select a file smaller than ${maxDataSize}MB.`
      );
      return false; 
    }
    return true; 
  } catch (error) {
    console.error("File size validation failed:", error.message);
    Alert.alert("Error", "Unable to validate the file size.");
    return false;
  }
};