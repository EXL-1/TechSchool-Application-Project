import React, { useState } from "react";
import { View, StyleSheet, KeyboardAvoidingView, ScrollView, TouchableWithoutFeedback, Keyboard } from "react-native";
import CircularButton from "../buttons/circularButton";
import HeaderComponent from "../text/header";
import InputComponent from "./inputs/input";
import { globalStyles } from "../../styles/globalStyles";
import { colors } from "../../styles/colors";

// Form Component with header, input fields, submit and quit buttons
const FormComponent = ({
  headerText,
  initialData = {},
  onSubmit,
  onQuit,
  submitText = "Submit",
  quitText = "Quit",
  disableTitle = false,
  disableDescription = false,
  children,
}) => {

  // Initial data
  const initialName = initialData.name || "";
  const initialDescription = initialData.description || "";

  const [name, setName] = useState(initialName);
  const [description, setDescription] = useState(initialDescription);

  // Handle submit button
  const handleSubmit = () => {
    const formData = { name, description };
    if (onSubmit) {
      onSubmit(formData);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <ScrollView contentContainerStyle={globalStyles.centeredContainer}>

      <HeaderComponent text={headerText} />

      {!disableTitle && (
      <InputComponent
        value={name}
        onChangeText={setName}
        placeholder="Enter Name"
        style={globalStyles.mediumWide}
      />
      )}

      {!disableDescription && (
        <InputComponent
          value={description}
          onChangeText={setDescription}
          multiline
          placeholder="Enter description"
          style={globalStyles.mediumWide}
        />
      )}
    
      {children}

      <CircularButton
        text={submitText}
        onPress={handleSubmit}
        style={[globalStyles.tight, { marginTop: 16 }]}
      />

      <CircularButton
        text={quitText}
        onPress={onQuit}
        style={[globalStyles.tight, globalStyles.buttonReturn]}
      />
    </ScrollView>
    </TouchableWithoutFeedback>
  );
};


export default FormComponent;
