import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { globalStyles } from "../../styles/globalStyles";
import DefaultTextComponent from "../text/defaultText";
import { colors } from "../../styles/colors";

// Error State Component where error message is displayed
const ErrorState = ({ message = "An error occurred." }) => (
  <View style={globalStyles.centeredContainer}>
    <DefaultTextComponent text={message}/>
  </View>
);

export default ErrorState;