import React from "react";
import { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { PaperProvider } from "react-native-paper";
import AuthStack from "./AuthStack";
import MainTabs from "./MainTabs";
import { useAuthState, useAuthRole } from "../utils/authUtils";

// Main navigator for the app
const AppNavigator = () => {
  const isLoggedIn = useAuthState();
  useAuthRole();

  return (
    <PaperProvider>
      <NavigationContainer>
        {isLoggedIn ? <MainTabs /> : <AuthStack />}
      </NavigationContainer>
    </PaperProvider>
  );
};

export default AppNavigator;