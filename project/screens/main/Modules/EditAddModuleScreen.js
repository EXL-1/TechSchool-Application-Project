import React, { useState, useEffect } from "react";
import { View, Alert } from "react-native";
import { TextInput, Text } from "react-native-paper";
import { useSelector, useDispatch } from "react-redux";
import {
  selectChosenModule,
  createModule,
  editModule,
  removeModule,
} from "../../../redux/slices/modulesSlice";
import { selectChosenCourse } from "../../../redux/slices/coursesSlice";
import { getUserByEmail } from "../../../backend/services/usersService";
import { useCurrentUser } from "../../../utils/authUtils";
import { globalStyles } from "../../../styles/globalStyles";
import {
  FormComponent,
  PrimaryButton,
  DefaultTextComponent,
  InputComponent,
} from "../../../components/ComponentExports";
import { validateEmptyFields } from "../../../utils/validationUtils";
import { handleQuitWithDelete } from "../../../utils/firestoreUtils";

// This screen is used to edit or add a module for a selected course
const EditAddModuleScreen = ({ navigation, route }) => {
  const { mode } = route.params || {};
  const dispatch = useDispatch();
  const user = useCurrentUser();

  const selectedModule = useSelector(selectChosenModule);
  const selectedCourse = useSelector(selectChosenCourse);

  const [moduleName, setModuleName] = useState("");
  const [lecturer, setLecturer] = useState("");
  const [moduleDescription, setModuleDescription] = useState("");

  // Set the module data if in edit mode
  useEffect(() => {
    if (mode === "edit" && selectedModule) {
      setModuleName(selectedModule.moduleName);
      setLecturer(selectedModule.moduleLecturer);
      setModuleDescription(selectedModule.moduleDescription);
    }
  }, [mode, selectedModule]);

  // Validate data for the module fields
  const validateData = async () => {
    // Check if course is selected
    if (!selectedCourse?.id) {
      Alert.alert("Data Error", "Course value is missing.");
      return false; 
    }
    
    const fields = [
      { label: "Module Name", value: moduleName },
      { label: "Module Description", value: moduleDescription },
      { label: "Module Lecturer", value: lecturer },
    ];
    const validation = validateEmptyFields(fields);
  
    if (!validation.valid) {
      Alert.alert("Validation Error", validation.message);
      return false; 
    }

    // Validate lecturer email
    try {
      const moduleLecturer = await getUserByEmail(lecturer.toLowerCase());
      if (!moduleLecturer) {
        Alert.alert("Data Error", "The lecturer email provided was not found.");
        return false; 
      }
    } catch (error) {
      console.error("Error validating lecturer email:", error);
      Alert.alert("Error", "An error occurred while validating the lecturer email.");
      return false; 
    }
  
    return true; 
  };

  // Handle the form submission for the module
  const handleFormSubmit = async () => {
    const isValid = await validateData();
    if (!isValid) {
      return; 
    }
    const baseModuleData = {
      moduleName: moduleName,
      moduleDescription: moduleDescription,
      moduleLecturer: lecturer.toLowerCase(),
    };

    const additionalModuleData =
      mode !== "edit"
        ? {
            createdAt: new Date().toISOString(),
            createdBy: user?.email,
          }
        : {};

    const moduleData = { ...baseModuleData, ...additionalModuleData };
    
    // Create or edit the module based on the mode
    if (mode === "edit" && selectedModule) {
      dispatch(
        editModule({
          courseId: selectedCourse.id,
          moduleId: selectedModule?.id,
          moduleData,
        })
      )
        .then(() => {
          Alert.alert("Success", `Module "${moduleName}" updated!`);
          navigation.goBack();
        })
        .catch(() => {
          Alert.alert("Error", "Failed to update module.");
        });
    } else {
      dispatch(
        createModule({
          courseId: selectedCourse.id,
          moduleData,
        })
      )
        .then(() => {
          Alert.alert("Success", `Module "${moduleName}" created!`);
          navigation.goBack();
        })
        .catch(() => {
          Alert.alert("Error", "Failed to create module.");
        });
    }
  };

  // Handle quit or deletion of the module
  const handleDelete = () => {
    handleQuitWithDelete({
      selectedItem: selectedModule,
      selectedItemName: selectedModule?.moduleName,
      dispatchAction: () =>
        dispatch(
          removeModule({
            courseId: selectedCourse.id,
            moduleId: selectedModule.id,
          })
        ),
      navigation: navigation.goBack,
      mode,
      item: "Module",
    });
  };

  // Render the screen components
  return (
    <View style={globalStyles.relativeContainer}>
      <FormComponent
        headerText={mode === "edit" ? "Edit Module" : "Add Module"}
        onSubmit={handleFormSubmit}
        disableTitle={true}
        disableDescription={true}
        onQuit={handleDelete}
        quitText={mode === "edit" ? "Delete Module" : "Cancel and Go Back"}
        submitText={mode === "edit" ? "Update Module" : "Create Module"}
      >
        <InputComponent
          label="Module Name"
          value={moduleName}
          onChangeText={setModuleName}
          style={globalStyles.mediumWide}
        />

        <InputComponent
          label="Module Lecturer"
          value={lecturer}
          onChangeText={setLecturer}
          style={globalStyles.mediumWide}
        />

        <InputComponent
          placeholder="Module Description"
          multiline={true}
          value={moduleDescription}
          onChangeText={setModuleDescription}
          style={[globalStyles.mediumWide]}
        />
      </FormComponent>
    </View>
  );
};

export default EditAddModuleScreen;
