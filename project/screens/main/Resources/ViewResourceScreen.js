import React from "react";
import { useState, useEffect } from "react";
import { View, Image, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { selectChosenResource } from "../../../redux/slices/resourcesSlice";
import { getFileURL } from "../../../backend/firebase/storageCore";
import { formatDate } from "../../../utils/componentsUtils";
import { globalStyles } from "../../../styles/globalStyles";
import {
  HeaderComponent,
  DefaultTextComponent,
  CircularButton,
  CardComponent,
} from "../../../components/ComponentExports";
import { useAuthDetails } from "../../../utils/authUtils";

// Screen to view details of a selected resource
const ViewResourceScreen = ({ navigation }) => {
  const { permissions } = useAuthDetails();
  const [fileURL, setFileURL] = useState(null);
  const selectedResource = useSelector(selectChosenResource);

  // Get the file URL for the resource
  useEffect(() => {
    if (selectedResource?.fileURL) {
      setFileURL(selectedResource.fileURL);
    }
  }, [selectedResource]);

  // Show an error message if no resource is selected
  if (!selectedResource) {
    return (
      <View style={globalStyles.centeredContainer}>
        <DefaultTextComponent
          text="No resource Exists."
          style={globalStyles.textError}
        />
      </View>
    );
  }

  // Render the screen with the resource details
  return (
    <View style={globalStyles.centeredContainer}>
      <HeaderComponent
        text="Resource Details"
        style={globalStyles.spacingBottom}
      />

      <CardComponent
        title={`${selectedResource.resourceName || "N/A"}`}
        description={`${selectedResource.resourceDescription || "N/A"}`}
        style={globalStyles.wide}
      >
        {fileURL && (
          <>
            <Image source={{ uri: fileURL }} style={globalStyles.image} />
            <DefaultTextComponent
              text={`Uploaded by: ${selectedResource.uploadedBy || "N/A"}`}
              style={globalStyles.centeredText}
            />
          </>
        )}
      </CardComponent>

      {permissions?.canManageResources && (
        <CircularButton
          text="Modify Resource"
          onPress={() => {
            navigation.replace("EditResource");
          }}
          style={globalStyles.tight}
        />
      )}

      <CircularButton
        text="Back to Resources"
        onPress={() => navigation.goBack()}
        style={[globalStyles.tight, globalStyles.buttonReturn]}
      />
    </View>
  );
};

export default ViewResourceScreen;
