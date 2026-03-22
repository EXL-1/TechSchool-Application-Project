import React, { useState } from "react";
import { View, Alert } from "react-native";
import {
  HeaderComponent,
  InputComponent,
  CircularButton,
  ErrorComponent,
} from "../../components/ComponentExports";
import { globalStyles } from "../../styles/globalStyles";
import { signInUser } from "../../backend/firebase/authCore";
import { validateEmailAndPassword } from "../../utils/validationUtils";

// This screen is used to login the user
const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // This function is used to handle the login process
  const handleLogin = async () => {
    const validation = validateEmailAndPassword(email, password);

    // If the validation fails, set the error message and return
    if (!validation.valid) {
      setErrorMessage(validation.message);
      return false;
    }

    // If the validation passes, try to sign in the user
    try {
      const user = await signInUser(email, password);
      Alert.alert("Login Successful", `Welcome, ${user.email}`);
      return true;
    } catch (error) {
      setErrorMessage("Invalid email or password");
      return false;
    }
  };

  return (
    <View style={globalStyles.centeredContainer}>
      <HeaderComponent text="Login Menu" />
      <InputComponent
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        error={!!errorMessage}
        style={globalStyles.mediumWide}
      />

      <InputComponent
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        error={!!errorMessage}
        style={[{ marginBottom: 15, }, globalStyles.mediumWide]}
      />

      {errorMessage ? (
        <ErrorComponent text={errorMessage} style={{ marginVertical: 5 }} />
      ) : null}
      <CircularButton
        text="Login"
        onPress={handleLogin}
        style={[globalStyles.halfWidth, { marginTop: 15 }]}
      />
    </View>
  );
};

export default LoginScreen;
