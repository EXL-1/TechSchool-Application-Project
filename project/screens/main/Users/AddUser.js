import React, { useState } from "react";
import {
  View,
  Alert,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { addUser, getUserByEmail } from "../../../backend/services/usersService";
import { signUpUser, signOutUser } from "../../../backend/firebase/authCore";
import {
  validateEmptyFields,
  validateEmailAndPassword,
} from "../../../utils/validationUtils";
import { globalStyles } from "../../../styles/globalStyles";
import {
  HeaderComponent,
  InputComponent,
  CircularButton,
} from "../../../components/ComponentExports";
import DropDownPicker from "react-native-dropdown-picker";

const AddUserScreen = ({ navigation }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(null);
  const [subRole, setSubRole] = useState(null);
  const [roleList, setRoleList] = useState(false);
  const [subRoleList, setSubRoleList] = useState(false);

  // Validate data for fields
  const validateData = async () => {
    const fields = [
      { label: "Name", value: name },
      { label: "Email", value: email },
      { label: "Password", value: password },
    ];

    const validation = validateEmptyFields(fields);

    if (!validation.valid) {
      Alert.alert("Validation Error", validation.message);
      return false;
    }

    const validationEmailAndPassword = validateEmailAndPassword(
      email,
      password
    );

    if (!validationEmailAndPassword.valid) {
      Alert.alert(validationEmailAndPassword.message);
      return false;
    }

    if (!role || role.length === 0) {
          Alert.alert("Validation Error", "Please select at least one Role.");
          return false;
        }
    
    if (role === "staff" && subRole === "none") {
      Alert.alert("Validation Error", "Staff must have a subRole.");
      return false;
    }

    if (role === "student" && subRole !== "none") {
      Alert.alert("Validation Error", "Students cannot have a subRole.");
      return false;
    }
    
    // Validate email
        try {
          const validEmail = await getUserByEmail(email.toLowerCase());
          if (validEmail) {
            Alert.alert("Data Error", "Duplicate email found.");
            return false;
          }
        } catch (error) {
          console.error("Error validating lecturer email:", error);
          Alert.alert(
            "Error",
            "An error occurred while validating the lecturer email."
          );
          return false;
        }

    return true;
  };

  const handleFormSubmit = async () => {
    const isValid = await validateData();
    if (!isValid) {
      return;
    }
    
    try {
      const user = await signUpUser(email, password, name);

      const emailLowerCase = email.toLowerCase();

      const userData = {
        createAt: new Date().toISOString(),
        name,
        email: emailLowerCase,
        role,
        subRole,
        uid: user?.uid,
      };
      
      await addUser(userData, user.uid);
      Alert.alert("Success", `User added ${name} and signed in!`);
        navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Failed to add user. Please try again.");
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={globalStyles.centeredContainer}>
        <HeaderComponent text="Add User" />

        <InputComponent
          label="User Name"
          value={name}
          onChangeText={setName}
          style={globalStyles.mediumWide}
        />

        <InputComponent
          label="User Email"
          value={email}
          onChangeText={setEmail}
          style={globalStyles.mediumWide}
        />

        <InputComponent
          label="User Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={globalStyles.mediumWide}
        />

        <DropDownPicker
          open={roleList}
          value={role}
          items={[
            { label: "Student", value: "student" },
            { label: "Staff", value: "staff" },
          ]}
          setOpen={setRoleList}
          setValue={setRole}
          placeholder="Select User Role"
          dropDownDirection="TOP"
          style={[
            globalStyles.mediumWide,
            { alignSelf: "center", marginVertical: 10 },
          ]}
          dropDownContainerStyle={[
            globalStyles.mediumWide,
            { alignSelf: "center", marginVertical: 10 },
          ]}
        />

        <DropDownPicker
          open={subRoleList}
          value={subRole}
          items={[
            { label: "None", value: "none" },
            { label: "Lecturer", value: "Lecturer" },
            { label: "Academic Misconduct", value: "AcademicMisconduct" },
            { label: "Admin", value: "Admin" },
            { label: "HR", value: "HR" },
          ]}
          setOpen={setSubRoleList}
          setValue={setSubRole}
          placeholder="Select User Position"
          dropDownDirection="TOP"
          style={[
            globalStyles.mediumWide,
            { alignSelf: "center", marginVertical: 10 },
          ]}
          dropDownContainerStyle={[
            globalStyles.mediumWide,
            { alignSelf: "center", marginVertical: 10 },
          ]}
        />

        <CircularButton
          text="Create User"
          onPress={handleFormSubmit}
          style={[globalStyles.tight, { marginTop: 16 }]}
        />

        <CircularButton
          text="Cancel and Go Back"
          onPress={() => navigation.goBack()}
          style={[globalStyles.tight, globalStyles.buttonReturn]}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default AddUserScreen;
