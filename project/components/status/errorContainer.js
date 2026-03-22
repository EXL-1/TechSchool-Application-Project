import React from "react";
import { View, StyleSheet } from "react-native";
import DefaultTextComponent from "../text/defaultText";
import PrimaryButton from "../buttons/primaryButton";
import { globalStyles } from "../../styles/globalStyles";

// Error Container Component where error message is displayed
const ErrorContainer = ({ message, onRetry }) => {
  return (
    <View style={globalStyles.centeredContainer}>
      <DefaultTextComponent
        text={message || "An Error occurred. Please try again later."}
        style={globalStyles.textError}
      />
      {onRetry && (
        <PrimaryButton
          text="Retry"
          onPress={onRetry}
        />
      )}
    </View>
  );
};

export default ErrorContainer;