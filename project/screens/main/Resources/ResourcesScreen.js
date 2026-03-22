import { useEffect, useState } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchResources,
  selectResourcesError,
  selectAllResources,
  selectResourcesLoading,
  setChosenResource,
} from "../../../redux/slices/resourcesSlice";
import { selectChosenCourse } from "../../../redux/slices/coursesSlice";
import { selectChosenModule } from "../../../redux/slices/modulesSlice";
import {
  HeaderComponent,
  DefaultTextComponent,
  LoadingState,
  CardComponent,
  CustomFABGroup,
  PrimaryButton,
  ErrorContainer,
  DescriptionComponent,
  WithLoadingAndError,
} from "../../../components/ComponentExports";
import { globalStyles } from "../../../styles/globalStyles";
import { formatDate } from "../../../utils/componentsUtils";
import { colors } from "../../../styles/colors";
import { useAuthDetails } from "../../../utils/authUtils";
import { useRefreshData } from "../../../utils/firestoreUtils";

// This screen is used to display the resources for a selected course and module
const ResourcesScreen = ({ navigation }) => {
  const { permissions } = useAuthDetails();

  const dispatch = useDispatch();

  const selectedCourse = useSelector(selectChosenCourse);
  const selectedModule = useSelector(selectChosenModule);
  const resources = useSelector(selectAllResources);
  const loading = useSelector(selectResourcesLoading);
  const error = useSelector(selectResourcesError);

  // Live Reloading with thorough validation
  useRefreshData(
    fetchResources,
    selectedCourse?.id && selectedModule?.id
      ? { courseId: selectedCourse.id, moduleId: selectedModule.id }
      : null,
    [selectedCourse?.id, selectedModule?.id]
  );

  // Render the resource card
  const renderResource = ({ item }) => (
    <CardComponent
      title={item.resourceName || "No name available."}
      subTitle={`Posted: ${formatDate(item.createdAt) || "Unknown"}`}
    >
      {permissions?.canAccessResources && (
        <PrimaryButton
          text="View Resource"
          onPress={() => {
            dispatch(setChosenResource(item.id));
            navigation.navigate("ViewResource");
          }}
          style={[globalStyles.buttonWideStyle]}
        />
      )}

      {permissions?.canManageResources && (
        <PrimaryButton
          text="View & Manage Resource"
          onPress={() => {
            dispatch(setChosenResource(item.id));
            navigation.navigate("ViewResource");
          }}
          style={[globalStyles.buttonWideStyle]}
        />
      )}
    </CardComponent>
  );

  // Render the screen with the resource cards
  return (
    <View style={globalStyles.listContainer}>
        {error ? (
        <ErrorContainer message="Failed to load resources" />
      ) : (
        <FlatList
          data={resources}
          keyExtractor={(item) => item.id}
          renderItem={renderResource}
          contentContainerStyle={globalStyles.spacingHorizontal}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          ListFooterComponent={
            loading && (
              <LoadingState/>
            )
          }
          ListEmptyComponent={
            <DefaultTextComponent
              text="No resources available"
              style={{ textAlign: "center" }}
            />
          }
        />
      )}
      {permissions?.canManageResources && (
        <CustomFABGroup
          actions={[
            {
              label: "Add Resource",
              icon: "folder",
              onPress: () => navigation.navigate("AddResource"),
            },
          ]}
          mainIcon="menu"
          closeIcon="close"
          backgroundColor={colors.primary}
          iconColor={colors.white}
        />
      )}
    </View>
  );
};

export default ResourcesScreen;
