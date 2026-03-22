import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  getMetadata,
} from "firebase/storage";
import { storage } from "./firebaseConfig";

// Firebase Storage functions built with Firebase documentation as a foundation: https://firebase.google.com/docs

// Upload a file to Firebase Storage
export const uploadFile = async (file, path, setProgress) => {
  if (!setProgress || !file || !path) {
    throw new Error(
      "File, path, and progress are required to upload a file."
    );
  }
  try {

    const storageReference = ref(storage, path);

    console.log("Starting the upload task...");
    const uploadTask = uploadBytesResumable(storageReference, file);

    // State changes, errors and the progress of the upload. 
    return new Promise((resolve, reject) => {
      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress = Math.round(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          console.log(`Current Upload progress: ${progress}%`);
          setProgress(progress);
        },
        (error) => {
          console.error("Upload encountered an error:", error);
          console.log("Error message:", error.message);
          reject(error);
        },
        async () => {
          console.log("Upload complete, fetching the download URL...");
          try {
            const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
            resolve(downloadURL);
          } catch (error) {
            console.error("Failed to fetch download URL:", error);
            reject(error);
          }
        }
      );
    });
  } catch (error) {
    console.error("An error occurred in attempting to upload the file:", error);
    throw error;
  }
};

// Delete a file from Firebase Storage
export const deleteFile = async (filePath) => {
  if (!filePath) {
    throw new Error("File path is required to delete a file.");
  }

  try {
    const fileReference = ref(storage, filePath);

    // Check if the file exists
    await getMetadata(fileReference);

    // Delete the file
    await deleteObject(fileReference);
    console.log(`File at the ${filePath} deleted successfully.`);
  } catch (error) {
    if (error.code === "storage/object-not-found") {
      console.warn(`File at ${filePath} does not exist, therefore delection is being skipped.`);
    } else {
      console.error(`Error deleting file at ${filePath}: ${error.message}`);
      throw error;
    }
  }
};
