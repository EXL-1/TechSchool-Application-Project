import React, { useState } from "react";
import { View, StyleSheet, Platform, TouchableWithoutFeedback } from "react-native";
import { FAB } from "react-native-paper";
import { colors } from "../../styles/colors";
import { globalStyles } from "../../styles/globalStyles";

// Custom Floating Action Button Group Component (React Native Paper)
const CustomGroupFAB = ({
  actions = [],
  mainIcon = "+",
  closeIcon = "X",
  iconColor = colors.white,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  // open menu when main button is pressed
  const handleMenuVisibility = () => {
    setIsOpen(!isOpen);
  };

  return (
    <View style={[
      Platform.OS === "ios" ? globalStyles.floatingActionButtonIOS : globalStyles.floatingActionButtonAndroid,
      { alignItems: "center" },
    ]}>

      {actions.map((action, index) => (
        <View key={index} style={[styles.action, { top: -(index + 1) * 70, opacity: isOpen ? 1 : 0 }]}>
          <FAB
            icon={action.icon}
            label={action.label}
            onPress={() => {
              handleMenuVisibility();
              action.onPress();
            }}
            style={styles.fabAction}
            color={iconColor}
          />
        </View>
      ))}

      <FAB
        icon={isOpen ? closeIcon : mainIcon}
        onPress={handleMenuVisibility}
        style={{ backgroundColor: colors.primary, }}
        color={iconColor}
      />
    </View>
  );
};

const styles = StyleSheet.create({

  action: {
    position: "absolute",
    alignItems: "center",
    right: 0,
  },

  fabAction: {
    marginBottom: 10, 
    backgroundColor: colors.primary,
    width: 200,
  },

});

export default CustomGroupFAB;
