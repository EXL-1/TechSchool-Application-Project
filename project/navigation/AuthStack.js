import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { withSafeArea } from "../styles/globalStyles";
import { LoginScreen } from "../screens/ScreenExports";

const Stack = createStackNavigator();

// Stack navigator for the authentication
const AuthStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Login"
      component={withSafeArea(LoginScreen)}
      options={{ title: "Login Menu" }}
    />
  </Stack.Navigator>
);

export default AuthStack;