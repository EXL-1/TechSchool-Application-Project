import React from "react";
import { useState, useEffect } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { selectChosenAssignment } from "../../../redux/slices/assignmentsSlice";
import { getSubmissionsByAssignmentIdAndUserId } from "../../../backend/services/submissionsService";
import { globalStyles } from "../../../styles/globalStyles";
import { formatDate } from "../../../utils/componentsUtils";
import { useRefreshData } from "../../../utils/firestoreUtils";
import { selectPhoto } from "../../../utils/mediaUtils";
import {
  HeaderComponent,
  DefaultTextComponent,
  PrimaryButton,
  CardComponent,
  CircularButton,
} from "../../../components/ComponentExports";
import { useAuthDetails, useCurrentUser } from "../../../utils/authUtils";
import { colors } from "../../../styles/colors";

// Screen to view details of a selected assignment
const ViewAssignmentScreen = ({ navigation }) => {
  const { permissions } = useAuthDetails();
  const user = useCurrentUser();
  const dispatch = useDispatch();
  const selectedAssignment = useSelector(selectChosenAssignment);

  const [studentSubmitted, setStudentSubmitted] = useState(false);

  // Check if the student has already submitted the assignment
  useEffect(() => {
    const checkSubmissionStatus = async () => {
      try {
        if (user && selectedAssignment) {
          const submission = await getSubmissionsByAssignmentIdAndUserId(
            selectedAssignment.id,
            user.uid
          );
          setStudentSubmitted(submission.length > 0);
        }
      } catch (error) {
        console.error("Error checking submission status:", error);
      }
    };

    checkSubmissionStatus();
  }, [user, selectedAssignment]);

  // Show an error message if no assignment is selected
  if (!selectedAssignment) {
    return (
      <View style={globalStyles.centeredContainer}>
        <DefaultTextComponent
          text="No assignment Exists."
          style={globalStyles.textError}
        />
      </View>
    );
  }

  const isDeadlinePassed = new Date() > new Date(selectedAssignment?.dueDate);

  // Show the assignment details
  return (
    <View style={globalStyles.centeredContainer}>
      <HeaderComponent
        text="Assignment Details"
        style={globalStyles.spacingBottom}
      />

      <CardComponent
        title={`Assignment: ${selectedAssignment?.assignmentName || "N/A"}`}
        description={`${selectedAssignment?.assignmentDescription || "N/A"}`}
        style={globalStyles.wide}
      >
        {isDeadlinePassed ? (
          <DefaultTextComponent
            text="Assignment Ended"
            style={[globalStyles.textError, { marginTop: 15 }]}
          />
        ) : (
          <DefaultTextComponent
            text={`Deadline: ${formatDate(selectedAssignment?.dueDate)}`}
            style={[globalStyles.deadline]}
          />
        )}
        {permissions?.canManageAssignments && (
        <PrimaryButton
          text="View Submissions"
          onPress={() => {
            navigation.replace("ViewSubmissions");
          }}
          style={[globalStyles.wide, globalStyles.buttonWideStyle]}
        />
        )}
      </CardComponent>

      {permissions?.canManageAssignments && (
        <>
          <CircularButton
            text="Modify Assignment"
            onPress={() => {
              navigation.replace("EditAssignment");
            }}
            style={[globalStyles.tight]}
          />
        </>
      )}

      {permissions?.canSubmitAssignments && studentSubmitted && (
        <CircularButton
          text="Submission Complete"
          onPress={() => {
            Alert.alert(
              "Submission Completed",
              "You have already submitted this assignment."
            );
          }}
          icon="check-circle"
          style={[globalStyles.tight, globalStyles.buttonSuccess]}
        />
      )}

      {permissions?.canSubmitAssignments &&
        !isDeadlinePassed &&
        !studentSubmitted && (
          <CircularButton
            text="Submit Assignment"
            onPress={() => {
              navigation.replace("SubmitAssignment");
            }}
            style={globalStyles.tight}
          />
        )}

      <CircularButton
        text="Back to Assignments"
        onPress={() => navigation.goBack()}
        style={[globalStyles.tight, globalStyles.buttonReturn]}
      />
    </View>
  );
};

export default ViewAssignmentScreen;
