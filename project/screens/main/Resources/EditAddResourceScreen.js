import React, { useState, useEffect } from "react";
import { View, Image, Alert } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  selectChosenResource,
  createResource,
  editResource,
  removeResource,
} from "../../../redux/slices/resourcesSlice";
import { selectChosenCourse } from "../../../redux/slices/coursesSlice";
import { selectChosenModule } from "../../../redux/slices/modulesSlice";
import { useCurrentUser } from "../../../utils/authUtils";
import { deleteFile } from "../../../backend/firebase/storageCore";
import { globalStyles } from "../../../styles/globalStyles";
import {
  FormComponent,
  PrimaryButton,
  DefaultTextComponent,
} from "../../../components/ComponentExports";
import {
  selectPhoto,
  uriToBlob,
  validateFileSize,
} from "../../../utils/mediaUtils";
import { uploadFile } from "../../../backend/firebase/storageCore";
import { handleQuitWithDelete } from "../../../utils/firestoreUtils";
import { validateEmptyFields } from "../../../utils/validationUtils";

// This screen is used to edit or add a resource for a selected course and module
const EditAddResourceScreen = ({ navigation, route }) => {
  const { mode } = route.params || {};
  const dispatch = useDispatch();
  const user = useCurrentUser();

  const selectedResource = useSelector(selectChosenResource);
  const selectedCourse = useSelector(selectChosenCourse);
  const selectedModule = useSelector(selectChosenModule);

  const [image, setImage] = useState(null);
  const [fileURL, setFileURL] = useState("");
  const [progress, setProgress] = useState(0);

  // Set the fileURL if in edit mode
  useEffect(() => {
    if (mode === "edit" && selectedResource) {
      setFileURL(selectedResource?.fileURL || "");
    }
  }, [mode, selectedResource]);

  // Validate the form data
  const validateData = async (formData) => {
    if (!selectedCourse?.id || !selectedModule?.id) {
      Alert.alert("Data Error", "Course or Module values are missing.");
      return false;
    }

    const fields = [
      { label: "Resource Name", value: formData.name },
      { label: "Resource Description", value: formData.description },
    ];

    const validation = validateEmptyFields(fields);

    if (!validation.valid) {
      Alert.alert("Validation Error", validation.message);
      return false;
    }

    return true;
  };

  // Select a file
  const selectFile = async () => {
    try {
      const selectedImage = await selectPhoto();
      if (selectedImage && (await validateFileSize(selectedImage))) {
        setImage(selectedImage);
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  // Handle form submission
  const handleUploadAndSubmit = async (formData) => {
    const isValid = await validateData(formData);
    if (!isValid) {
      return;
    }

    try {
      let downloadURL = fileURL;
      let fileName = selectedResource?.fileName || "";

      // Only upload if an image is selected
      if (image) {
        // Delete the old image from storage if editing and fileURL exists
        if (mode === "edit" && fileURL) {
          const oldFilePath = `resources/${selectedResource.fileName}`;
          await deleteFile(oldFilePath).catch((error) =>
            console.warn("Error deleting the older image:", error.message)
          );
        }

        // Upload the new image
        const blob = await uriToBlob(image);
        fileName = `resource_${selectedCourse.id}_${
          selectedModule.id
        }_${Date.now()}.jpg`;
        const filePath = `resources/${fileName}`;
        downloadURL = await uploadFile(blob, filePath, setProgress);
      }

      const baseResourceData = {
        resourceName: formData.name,
        resourceDescription: formData.description,
        fileURL: downloadURL,
        fileName: fileName,
      };

      const additionalResourceData =
        mode !== "edit"
          ? {
              createdAt: new Date().toISOString(),
              uploadedBy: user?.email,
            }
          : {};

      const resourceData = { ...baseResourceData, ...additionalResourceData };
      
      // Create or edit the resource
      if (mode === "edit" && selectedResource) {
        dispatch(
          editResource({
            courseId: selectedCourse.id,
            moduleId: selectedModule.id,
            resourceId: selectedResource.id,
            resourceData,
          })
        );
        Alert.alert(
          "Success",
          `Resource "${formData.name}" updated successfully!`
        );
      } else {
        dispatch(
          createResource({
            courseId: selectedCourse.id,
            moduleId: selectedModule.id,
            resourceData,
          })
        );
        Alert.alert(
          "Success",
          `Resource "${formData.name}" added successfully!`
        );
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert(
        "Submission Error",
        "Failed to submit resource. Please try again."
      );
    }
  };

  // Handle quitting or deleting a resource
  const handleQuit = () => {
    handleQuitWithDelete({
      selectedItem: selectedResource,
      selectedItemName: selectedResource?.resourceName,
      dispatchAction: () =>
        dispatch(
          removeResource({
            courseId: selectedCourse.id,
            moduleId: selectedModule.id,
            resourceId: selectedResource.id,
          })
        ),
      navigation: navigation.goBack,
      mode,
      item: "Resource",
    });
  };

  return (
    <FormComponent
      headerText={mode === "edit" ? "Edit Resource" : "Add Resource"}
      initialData={
        mode === "edit"
          ? {
              name: selectedResource?.resourceName,
              description: selectedResource?.resourceDescription,
            }
          : {}
      }
      onSubmit={handleUploadAndSubmit}
      onQuit={handleQuit}
      submitText={mode === "edit" ? "Update Resource" : "Add Resource"}
      quitText={mode === "edit" ? "Delete Resource" : "Back to Resources"}
    >
      {image ? (
        <>
          <Image source={{ uri: image }} style={globalStyles.image} />
        </>
      ) : (
        mode === "edit" && (
          <DefaultTextComponent
            text="Note: Images cannot be edited."
            style={{ marginTop: 5 }}
          />
        )
      )}

      {progress > 0 && (
        <DefaultTextComponent text={`Upload Progress: ${progress}%`} />
      )}

      <PrimaryButton
        text="Upload"
        onPress={selectFile}
        icon={"upload"}
        style={{ marginVertical: 10 }}
      />
    </FormComponent>
  );
};

export default EditAddResourceScreen;
