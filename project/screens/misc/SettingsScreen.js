import React, { useState } from "react";
import { View, Alert, Modal } from "react-native";
import { signOutUser } from "../../backend/firebase/authCore";
import { globalStyles } from "../../styles/globalStyles";
import {
  CircularButton,
  DefaultTextComponent,
  HeaderComponent,
  ModalBoxComponent,
} from "../../components/ComponentExports";
import { useCurrentUser, useAuthDetails } from "../../utils/authUtils";
import { colors } from "../../styles/colors";

// This screen is used to display the user settings
const SettingsScreen = () => {
  const user = useCurrentUser();
  const { role, subRole, permissions, loading, error } = useAuthDetails();
  const [modalVisible, setModalVisible] = useState(false);

  // This allows the user to sign out
  const handleSignOut = async () => {
    try {
      await signOutUser();
      Alert.alert("Signed out successfully");
    } catch (error) {
      Alert.alert("Error", "Failed to sign out. Please try again.");
    }
  };

  // Show the user settings UI with the user's details in a modal popup for more information
  return (
    <View style={globalStyles.centeredContainer}>
      <HeaderComponent text="Settings" />

      {loading ? (
        <DefaultTextComponent text="Loading user data..." />
      ) : error ? (
        <DefaultTextComponent
          text={`Error: ${error}`}
          style={globalStyles.textError}
        />
      ) : (
        <>
          <DefaultTextComponent text={`Role: ${role || "No role assigned"}`} />

          <DefaultTextComponent
            text={`Email: ${user?.email || "No email available"}`}
            style={{ marginBottom: 10 }}
          />

          <ModalBoxComponent
            title="User Information"
            closeLabel="Close"
            visible={modalVisible}
            setVisible={setModalVisible}
          >
            <View style={globalStyles.centerAligned}>
              <DefaultTextComponent
                text={`UID: ${user?.uid || "N/A"}`}
                style={[globalStyles.centeredText, { fontSize: 13 }]}
              />
              <DefaultTextComponent
                text={`Role: ${role || "No role assigned"}`}
                style={{ color: colors.black }}
              />
              <DefaultTextComponent
                text={`SubRole: ${subRole || "No subRole assigned"}`}
                style={{ color: colors.black }}
              />
              <DefaultTextComponent
                text={`Email: ${user?.email || "N/A"}`}
                style={{ color: colors.black }}
              />
              <DefaultTextComponent
                text={`Account Created: ${user?.created || "N/A"}`}
                style={{ color: colors.black }}
              />
              <DefaultTextComponent
                text={`Last Signed In: ${user?.lastSignedIn || "N/A"}`}
                style={{ color: colors.black }}
              />
              <DefaultTextComponent
                text={`Email Verified: ${user?.emailVerified ? "Yes" : "No"}`}
                style={{ color: colors.black }}
              />
              <DefaultTextComponent
                text={`Name: ${user?.displayName || "N/A"}`}
                style={{ color: colors.black, marginBottom: 10 }}
              />
              <DefaultTextComponent
                text={`Permissions: ${
                  permissions && Object.keys(permissions).length > 0
                    ? Object.entries(permissions)
                        .map(
                          ([key, value]) => `${key}: ${value ? "Yes" : "No"}`
                        )
                        .join(", ")
                    : "No permissions assigned"
                }`}
                style={[{
                  color: colors.black,
                  textAlign: "center",
                  marginBottom: 10,
                }, globalStyles.spacingHorizontal]}
              />
            </View>
          </ModalBoxComponent>
        </>
      )}

      <CircularButton
        text="User Info"
        onPress={() => setModalVisible(true)}
        style={[globalStyles.halfWidth]}
      />

      <CircularButton
        text="Sign Out"
        onPress={handleSignOut}
        style={[globalStyles.buttonReturn, globalStyles.halfWidth]}
      />
    </View>
  );
};

export default SettingsScreen;
