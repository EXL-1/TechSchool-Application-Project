import React from "react";
import { StyleSheet, Platform } from "react-native";
import { FAB } from "react-native-paper";
import { colors } from "../../styles/colors";
import { globalStyles } from "../../styles/globalStyles";

// Custom Floating Action Button (React native paper)
const CustomFAB = ({
  icon = "plus",
  label,
  onPress,
  color = colors.white,
  backgroundColor = colors.primary,
  style,
  visible = true,
  disabled = false,
}) => {
  return (
    visible && (
      <FAB
        icon={icon}
        label={label}
        onPress={onPress}
        color={color}
        style={[
          Platform.OS === "ios" ? globalStyles.floatingActionButtonIOS : globalStyles.floatingActionButtonAndroid,
          { backgroundColor },
          style,
        ]}
        disabled={disabled}
      />
    )
  );
};



export default CustomFAB;
