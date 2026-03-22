import React from "react";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { withSafeArea } from "../styles/globalStyles";
import { ResourcesScreen, AssignmentsScreen } from "../screens/ScreenExports";
import { colors } from "../styles/colors";

const TopTab = createMaterialTopTabNavigator(); 

// Top tabs navigator for the module details
const ModuleDetailsTopTabs = ({ route }) => {
  const { initialTab } = route.params || {};
  return (
  <TopTab.Navigator
  initialRouteName={initialTab || "Resources"}
    screenOptions={{
      height: 50,
      tabBarLabelStyle: {
        fontSize: 14,
        fontWeight: "bold",
        textTransform: "none",
      },
      tabBarStyle: { backgroundColor: colors.white },
      tabBarIndicatorStyle: { backgroundColor: colors.primary, height: 4 },
      swipeEnabled: true,
    }}
  >
    <TopTab.Screen name="Resources" component={withSafeArea(ResourcesScreen)}/>
    <TopTab.Screen
      name="Assignments"
      component={withSafeArea(AssignmentsScreen)}
    />
  </TopTab.Navigator>
  );
};

export default ModuleDetailsTopTabs;