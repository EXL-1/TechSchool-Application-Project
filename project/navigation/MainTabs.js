import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { withSafeArea } from "../styles/globalStyles";
import { StudentScreen, StaffScreen, SettingsScreen } from "../screens/ScreenExports";
import CoursesStack from "./CoursesStack";
import { getScreenOptions } from "../utils/navigationUtils";
import { LoadingState, WithLoadingAndError } from "../components/ComponentExports";
import { useCheckMainRole } from "../utils/authUtils";

const Tab = createBottomTabNavigator();

// Mapping of the tab names to the icons
const iconMapping = {
  Dashboard: "dashboard",
  Courses: "book",
  Settings: "settings",
};

// Main tabs navigator for the app
const MainTabs = () => {
  const { status, role } = useCheckMainRole();

  if (status === "loading" || !role) {
    return <LoadingState/>;
  }

  return (
    <WithLoadingAndError status={`${status}`}>
      <Tab.Navigator screenOptions={getScreenOptions(iconMapping)}>
        {role === "student" ? (
          <Tab.Screen
            name="Dashboard"
            component={withSafeArea(StudentScreen)}
          />
        ) : (
          <Tab.Screen name="Dashboard" component={withSafeArea(StaffScreen)} />
        )}
        <Tab.Screen
          name="Courses"
          component={CoursesStack}
          options={{ headerShown: false }}
        />
        <Tab.Screen name="Settings" component={withSafeArea(SettingsScreen)} />
      </Tab.Navigator>
    </WithLoadingAndError>
  );
};

export default MainTabs;