import React from "react";
import { Button } from "react-native-paper";
import { globalStyles } from "../../styles/globalStyles";

// This is a circular button component that can be used in the app
const CircularButton = ({ text, onPress, style, ...props }) => {
  return (
    <Button
      mode="contained"
      onPress={onPress}
      style={[globalStyles.buttonCircular, style]}
      labelStyle={globalStyles.textButton}
      {...props}
    >
      {text}
    </Button>
  );
};

export default CircularButton;
