import React, { useState, useEffect } from "react";
import { Alert, View, Button } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { selectChosenCourse } from "../../../redux/slices/coursesSlice";
import { selectChosenModule } from "../../../redux/slices/modulesSlice";
import {
  selectChosenAssignment,
  createAssignment,
  editAssignment,
  removeAssignment,
} from "../../../redux/slices/assignmentsSlice";
import { globalStyles } from "../../../styles/globalStyles";
import { validateEmptyFields } from "../../../utils/validationUtils";
import {
  PrimaryButton,
  FormComponent,
  ModalBoxComponent,
  CustomFABGroup,
  DatePickerButton,
} from "../../../components/ComponentExports";
import { colors } from "../../../styles/colors";
import { areFieldsValid } from "../../../utils/validationUtils";
import {
  handleQuitWithDelete,
  handleEditAdd,
} from "../../../utils/firestoreUtils";
import { useCurrentUser } from "../../../utils/authUtils";

// This screen is used to edit or add an assignment for a selected course and module
const EditAddAssignmentScreen = ({ navigation, route }) => {
  const { mode } = route.params || {};
  const user = useCurrentUser();
  const dispatch = useDispatch();

  const selectedCourse = useSelector(selectChosenCourse);
  const selectedModule = useSelector(selectChosenModule);
  const selectedAssignment = useSelector(selectChosenAssignment);

  const [deadline, setDeadline] = useState(new Date());

  // Set the deadline date if in edit mode
  useEffect(() => {
    if (mode === "edit" && selectedAssignment?.dueDate) {
      const parsedDate = Date.parse(selectedAssignment.dueDate)
        ? new Date(selectedAssignment.dueDate)
        : new Date();
      setDeadline(parsedDate);
    }
  }, [mode, selectedAssignment]);

  // Validate data for the assignment fields
  const validateData = (formData) => {
    if (!selectedCourse?.id || !selectedModule?.id) {
      Alert.alert("Data Error", "Course or Module values are missing.");
      return false;
    }

    const fields = [
      { label: "Assignment Name", value: formData.name },
      { label: "Assignment Description", value: formData.description },
    ];
    const validation = validateEmptyFields(fields);

    if (!validation.valid) {
      Alert.alert("Validation Error", validation.message);
      return false;
    }

    return true;
  };

  // Handle the form submission for the assignment
  const handleFormSubmit = (formData) => {
    const isValid = validateData(formData);
    if (!isValid) {
      return;
    }

    const baseAssignmentData = {
      assignmentName: formData.name,
      assignmentDescription: formData.description,
      dueDate: deadline.toISOString(),
    };

    const additionalAssignmentData =
      mode !== "edit"
        ? {
            createdAt: new Date().toISOString(),
            uploadedBy: user?.email,
            maxMarks: 100,
          }
        : {};

    const assignmentData = {
      ...baseAssignmentData,
      ...additionalAssignmentData,
    };

    // Handle the edit or add action for the assignment
    if (mode === "edit") {
      dispatch(
        editAssignment({
          courseId: selectedCourse.id,
          moduleId: selectedModule.id,
          assignmentId: selectedAssignment.id,
          assignmentData,
        })
      )
        .then(() => {
          Alert.alert("Success", `Assignment "${formData.name}" updated!`);
          navigation.goBack();
        })
        .catch(() => {
          Alert.alert("Error", "Failed to update assignment.");
        });
    } else {
      dispatch(
        createAssignment({
          courseId: selectedCourse.id,
          moduleId: selectedModule.id,
          assignmentData,
        })
      )
        .then(() => {
          Alert.alert("Success", `Assignment "${formData.name}" created!`);
          navigation.goBack();
        })
        .catch(() => {
          Alert.alert("Error", "Failed to create assignment.");
        });
    }
  };

  // Handle the quit or delete action for the assignment
  const handleQuit = () => {
    handleQuitWithDelete({
      mode,
      selectedItem: selectedAssignment,
      selectedItemName: selectedAssignment?.assignmentName,
      dispatchAction: () =>
        dispatch(
          removeAssignment({
            courseId: selectedCourse?.id,
            moduleId: selectedModule?.id,
            assignmentId: selectedAssignment?.id,
          })
        ),
      navigation: navigation.goBack,
      item: "Assignment",
    });
  };

  // Render the screen components
  return (
    <View style={globalStyles.relativeContainer}>
      <FormComponent
        headerText={mode === "edit" ? "Edit Assignment" : "Add Assignment"}
        initialData={
          mode === "edit" && selectedAssignment
            ? {
                name: selectedAssignment?.assignmentName || "",
                description: selectedAssignment?.assignmentDescription || "",
              }
            : {}
        }
        onSubmit={handleFormSubmit}
        onQuit={handleQuit}
        quitText={mode === "edit" ? "Delete Assignment" : "Cancel and Go Back"}
        submitText={mode === "edit" ? "Update Assignment" : "Create Assignment"}
        children={
          <DatePickerButton
            initialDate={deadline}
            onDateChange={setDeadline}
            textLabel="Deadline"
          />
        }
      />
    </View>
  );
};

export default EditAddAssignmentScreen;
