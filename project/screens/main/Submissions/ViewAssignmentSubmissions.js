import React, { useEffect, useState } from "react";
import { View, FlatList, StyleSheet, Image } from "react-native";
import { useSelector } from "react-redux";
import { getSubmissionsByAssignmentId } from "../../../backend/services/submissionsService";
import { selectChosenAssignment } from "../../../redux/slices/assignmentsSlice";
import { formatDate } from "../../../utils/componentsUtils";
import { getAllUsers } from "../../../backend/services/usersService";
import {
  HeaderComponent,
  DefaultTextComponent,
  ErrorContainer,
  CardComponent,
  PrimaryButton,
  ModalBoxComponent,
} from "../../../components/ComponentExports";
import { globalStyles } from "../../../styles/globalStyles";

// Note: I never expected to develop this, so it's kind of scrapped up code from other screens.

// Screen to view all submissions for a selected assignment
// Allows the teacher to preview the submissions
const ViewAssignmentSubmissionsScreen = ({ navigation }) => {
  const selectedAssignment = useSelector(selectChosenAssignment);
  const [submissions, setSubmissions] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [error, setError] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Fetch submissions and users on component mount
  useEffect(() => {
    const fetchSubmissionsAndUsers = async () => {
      try {
        if (selectedAssignment?.id) {
          const fetchedSubmissions = await getSubmissionsByAssignmentId(
            selectedAssignment.id
          );
          setSubmissions(fetchedSubmissions);
        }

        const users = await getAllUsers();
        setAllUsers(users);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError(error.message);
      }
    };

    fetchSubmissionsAndUsers();
  }, [selectedAssignment]);

  // Handle previewing a submission
  const handlePreviewSubmission = (submission) => {
    setSelectedSubmission(submission);
    setModalVisible(true);
  };

  // Show submissions and allows to preview them
  const renderSubmission = ({ item }) => {
    const student = allUsers.find((user) => user.id === item.userId);
    return (
      <CardComponent
        title={`Student: ${student?.name || "Unknown"}`}
        subTitle={`Email: ${student?.email || "Unknown"}`}
        description={`Submitted At: ${formatDate(item.submittedAt)}`}
      >
        <PrimaryButton
          text="Preview Submission"
          onPress={() => handlePreviewSubmission(item)}
          style={[globalStyles.wide, globalStyles.buttonWideStyle]}
        />
      </CardComponent>
    );
  };

  // render the screen with submissions
  return (
    <View style={globalStyles.listContainer}>
      <HeaderComponent text="Submissions" style={globalStyles.spacingBottom} />
      {error ? (
        <ErrorContainer message="Failed to load submissions" />
      ) : (
        <FlatList
          data={submissions}
          keyExtractor={(item) => item.id}
          renderItem={renderSubmission}
          contentContainerStyle={globalStyles.spacingHorizontal}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          ListEmptyComponent={
            <DefaultTextComponent
              text="No submissions available"
              style={{ textAlign: "center" }}
            />
          }
        />
      )}

      {selectedSubmission && (
        <ModalBoxComponent
          title="Submission Preview"
          visible={modalVisible}
          setVisible={setModalVisible}
          modalStyle={[globalStyles.modalContent, globalStyles.compact]}
        >
          <DefaultTextComponent
            text={`Submission Note: ${
              selectedSubmission.submissionNote || "No notes provided"
            }`}
            style={[globalStyles.textDescription, { textAlign: "center" }]}
          />
          {selectedSubmission.fileURL && (
            <Image
              source={{ uri: selectedSubmission.fileURL }}
              style={[globalStyles.image, { alignSelf: "center" }]}
            />
          )}
          <DefaultTextComponent
            text={`Submitted At: ${formatDate(selectedSubmission.submittedAt)}`}
            style={[globalStyles.textDescription, { textAlign: "center", marginBottom: 10 }]}
          />
        </ModalBoxComponent>
      )}
    </View>
  );
};

export default ViewAssignmentSubmissionsScreen;
