import React from "react";
import { View, ActivityIndicator} from "react-native";
import { globalStyles } from "../../styles/globalStyles";
import { colors } from "../../styles/colors";

// Loading State Component where loading indicator is displayed
const LoadingState = () => (
  <View style={globalStyles.centeredContainer}>
    <ActivityIndicator size="large" color={colors.primary} />
  </View>
);

export default LoadingState;