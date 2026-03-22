import React from "react";
import { View, ScrollView, Alert } from "react-native";
import { globalStyles } from "../../styles/globalStyles";
import {
  HeaderComponent,
  ProfileCard,
  CardComponent,
  PrimaryButton,
  SubTitleComponent,
  DescriptionComponent,
} from "../../components/ComponentExports";
import { useCurrentUser, useAuthDetails, useAuthRole } from "../../utils/authUtils";
import { colors } from "../../styles/colors";
import { renderCardSection } from "../../utils/componentsUtils";

// This screen is used to display the staff dashboard
const StaffScreen = ({ navigation }) => {

  // Get the current user and their role details
  const user = useCurrentUser();

  const { role, subRole, permissions } = useAuthDetails();

  const lowerCaseSubRole = subRole?.toLowerCase();

  // Show the staff dashboard UI with the user's details
  return (
    <ScrollView contentContainerStyle={globalStyles.centeredContainer}>
      <HeaderComponent
        text="Staff Dashboard"
        style={globalStyles.spacingBottom}
      />

      <View style={globalStyles.wide}>
        <ProfileCard
          title="Profile Information"
          name={`Name: ${user?.displayName || "No name available"}`}
          email={`Email: ${user?.email || "No email available"}`}
          iconName={"person"}
          children={
            <View>
              <DescriptionComponent
                text={`Position: ${subRole || "N/A"}`}
                style={[
                  { marginTop: 5, color: colors.black },
                ]}
              />
            </View>
          }
        />
        {permissions?.canManageAssignments &&
          renderCardSection("Assignments", "Manage and view assignments.", [
            {
              text: "View Submissions",
              onPress: () => Alert.alert("Important Notice", "Please navigate to courses to manage and view Assignments."),
              enabled: true,
            },
          ])}
        {permissions?.canManageCourses &&
          renderCardSection("Courses", "Manage and explore courses.", [
            {
              text: "View Courses",
              onPress: () =>  navigation.navigate("Courses"),
              enabled: true,
            },
            {
              text: "Upload Resources",
              onPress: () => Alert.alert("Important Notice", "Please navigate to courses to upload resources."),
              enabled: permissions.canManageResources,
            },
          ])}
        {lowerCaseSubRole === "academicmisconduct" &&
          renderCardSection("Reports", "Flag assignment misconduct.", [
            {
              text: "Flag for Review",
              onPress: () => console.log("Navigating to Report Misconduct"),
              enabled: true,
            },
          ])}
      </View>
    </ScrollView>
  );
};

export default StaffScreen;
