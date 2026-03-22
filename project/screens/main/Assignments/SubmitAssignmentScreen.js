import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  Alert,
  StyleSheet,
  TouchableWithoutFeedback,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { selectChosenAssignment } from "../../../redux/slices/assignmentsSlice";
import { selectChosenCourse } from "../../../redux/slices/coursesSlice";
import { selectChosenModule } from "../../../redux/slices/modulesSlice";
import { createSubmission } from "../../../redux/slices/submissionsSlice";
import { selectPhoto, uriToBlob, validateFileSize } from "../../../utils/mediaUtils";
import { uploadFile } from "../../../backend/firebase/storageCore";
import { globalStyles } from "../../../styles/globalStyles";
import {
  HeaderComponent,
  PrimaryButton,
  DefaultTextComponent,
  CircularButton,
  InputComponent,
} from "../../../components/ComponentExports";
import { useAuthDetails, useCurrentUser } from "../../../utils/authUtils";

// This screen is used to submit an assignment for a selected course and module
const SubmitAssignmentScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const user = useCurrentUser();

  const selectedAssignment = useSelector(selectChosenAssignment);
  const selectedCourse = useSelector(selectChosenCourse);
  const selectedModule = useSelector(selectChosenModule);

  const [image, setImage] = useState(null);
  const [progress, setProgress] = useState(0);
  const [submissionNote, setSubmissionNote] = useState("");
  const [fileURL, setFileURL] = useState("");

  // Validate the assignment, course, user, module, and media content
  const validateChecks = () => {
    if (!selectedAssignment || !selectedCourse || !selectedModule || !user) {
      Alert.alert("Data Error", "Assignment, course, user, or module data is missing.");
      return false;
    }
    if (!image) {
      Alert.alert("No Content Selected", "Please select a form of media to upload.");
      return false;
    }
    if (!submissionNote.trim()) {
      Alert.alert("Empty Note", "Please enter submission notes before uploading.");
      return false;
    }
    return true;
  };

  // Select a photo from the device's gallery
  const selectFile = async () => {
    try {
      const selectedImage = await selectPhoto();
      if (selectedImage) {
        const isSizeValid = await validateFileSize(selectedImage);
        if (isSizeValid) {
          setImage(selectedImage);
        }
      }
    } catch (error) {
      Alert.alert("Permission Error", error.message);
    }
  };

  // Upload the selected image to the Firebase storage
  const handleUpload = async () => {
    if (!validateChecks()) return;

    try {
      const blob = await uriToBlob(image);
      const fileName = `${user.uid}_${Date.now()}.jpg`;
      const downloadURL = await uploadFile(
        blob,
        `submissions/${selectedAssignment.id}/${fileName}`,
        setProgress
      );
      setFileURL(downloadURL);

      const submissionData = {
        userId: user.uid,
        assignmentId: selectedAssignment.id,
        courseId: selectedCourse.id,
        moduleId: selectedModule.id,
        fileURL: downloadURL,
        fileName: fileName,
        submissionNote: submissionNote,
        submittedAt: new Date().toISOString(),
      };

      dispatch(createSubmission(submissionData));
      Alert.alert("Success", "Assignment submitted successfully!");
      navigation.goBack();
    } catch (error) {
      console.error("Upload failed:", error);
      Alert.alert(
        "Upload Failed",
        "The assignment failed to upload. Please try again."
      );
    }
  };

  // Render the screen components
  return (
    <View style={globalStyles.centeredContainer}>
      <HeaderComponent
        text="Submit Assignment"
      />
      <DefaultTextComponent
        text={`Assignment: ${selectedAssignment?.assignmentName || "No Assignment Name"}`}
        style={globalStyles.subTitleLarger}
      />

      {image ? (
        <>
          <Image source={{ uri: image }} style={globalStyles.image} />
        </>
      ) : (
        <DefaultTextComponent text="No image selected" />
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
        <InputComponent
          placeholder="Submission Notes"
          value={submissionNote}
          onChangeText={setSubmissionNote}
          style={[globalStyles.compact, { marginVertical: 15 }]}
        />

      <CircularButton
        text="Submit Assignment"
        onPress={handleUpload}
        style={[globalStyles.tight]}
      />
      <CircularButton
        text="Back to Assignments"
        onPress={() => navigation.goBack()}
        style={[globalStyles.tight, globalStyles.buttonReturn]}
      />
    </View>
  );
};

export default SubmitAssignmentScreen;
