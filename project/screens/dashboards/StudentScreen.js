import React from "react";
import { View, StyleSheet, ScrollView, Alert } from "react-native";
import { globalStyles } from "../../styles/globalStyles";
import { colors } from "../../styles/colors";
import {
  HeaderComponent,
  TitleComponent,
  DescriptionComponent,
  PrimaryButton,
  ProfileCard,
  CardComponent,
} from "../../components/ComponentExports";
import { useAuthRole, useCurrentUser } from "../../utils/authUtils";
import { renderCardSection } from "../../utils/componentsUtils";

// This screen is used to display the student dashboard
const StudentScreen = ({ navigation }) => {

  // Get the current user
  const user = useCurrentUser();

  // Show the student dashboard UI with the user's details
  return (
    <ScrollView contentContainerStyle={globalStyles.centeredContainer}>
      <HeaderComponent
        text="Student Dashboard"
        style={globalStyles.spacingBottom}
      />
      <View style={globalStyles.wide}>
        <ProfileCard
          title="Profile Information"
          name={`Name: ${user?.displayName || "No name available"}`}
          email={`Email: ${user?.email || "No email available"}`}
          iconName={"person"}
        />

        {renderCardSection("Assignments", "Access and review your assignments.", [
          {
            text: "View My Assignments",
            onPress: () => Alert.alert("Important Notice", "Please navigate to courses to access and review your assignments."),
            enabled: true,
          },
          {
            text: "View My Results",
            onPress: () => Alert.alert("Important Notice", "Please navigate to courses to access and review your assignments."),
            enabled: true,
          },
        ])}

        {renderCardSection("Courses", "Explore your courses and their details.", [
          {
            text: "View Courses",
            onPress: () => navigation.navigate("Courses"),
            enabled: true,
          },
        ])}
      </View>
    </ScrollView>
  );
};

export default StudentScreen;
