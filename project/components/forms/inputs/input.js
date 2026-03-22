import React from "react";
import { TextInput } from "react-native-paper";
import { Keyboard, TouchableWithoutFeedback, View, KeyboardAvoidingView } from "react-native";
import { globalStyles } from "../../../styles/globalStyles";
import { colors } from "../../../styles/colors";

// Custom Input Component (React native paper)
const InputComponent = ({
  label,
  value,
  onChangeText,
  style,
  secureTextEntry = false,
  keyboardType,
  ...props
}) => {
  return (
    <TextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
      style={[globalStyles.inputField, style]}
      mode="contained"
      theme={{
        colors: {
          primary: colors.primary,
          underlineColor: "transparent",
        },
      }}
      {...props}
    />
  );
};

export default InputComponent;
