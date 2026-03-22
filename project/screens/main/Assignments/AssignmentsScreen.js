import { useEffect, useState } from "react";
import { View, FlatList, StyleSheet, Alert } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { getResources } from "../../../backend/services/resourcesService";
import { getAssignments } from "../../../backend/services/assignmentsService";
import { formatDate } from "../../../utils/componentsUtils";
import {
  HeaderComponent,
  DefaultTextComponent,
  LoadingState,
  CardComponent,
  CustomFABGroup,
  TitleComponent,
  ProfileCard,
  ModalBoxComponent,
  PrimaryButton,
  ErrorContainer,
  DescriptionComponent,
  WithLoadingAndError,
  UploadComponent,
} from "../../../components/ComponentExports";
import { selectChosenCourse } from "../../../redux/slices/coursesSlice";
import { selectChosenModule } from "../../../redux/slices/modulesSlice";
import {
  fetchAssignments,
  selectAllAssignments,
  selectAssignmentsError,
  selectAssignmentsLoading,
  setChosenAssignment,
} from "../../../redux/slices/assignmentsSlice";
import { globalStyles } from "../../../styles/globalStyles";
import { colors } from "../../../styles/colors";
import { useAuthDetails } from "../../../utils/authUtils";
import { useRefreshData } from "../../../utils/firestoreUtils";

// This screen is used to display the assignments for a selected course and module
const AssignmentsScreen = ({ navigation }) => {
  const [optionsVisible, setOptionsVisible] = useState(false);
  const { permissions } = useAuthDetails();

  const dispatch = useDispatch();

  const selectedCourse = useSelector(selectChosenCourse);
  const selectedModule = useSelector(selectChosenModule);
  const assignments = useSelector(selectAllAssignments);
  const loading = useSelector(selectAssignmentsLoading);
  const error = useSelector(selectAssignmentsError);

  // Live Reloading with thorough data validation
  useRefreshData(
    fetchAssignments,
    selectedCourse?.id && selectedModule?.id
      ? { courseId: selectedCourse.id, moduleId: selectedModule.id }
      : null,
    [selectedCourse?.id, selectedModule?.id]
  );

  // Render the assignment card
  const renderAssignment = ({ item }) => (
    <CardComponent
      title={`TCA: ${item.assignmentName}`}
      subTitle={`Deadline: ${formatDate(item.dueDate)}`}
      subTitleStyle={{ color: colors.error }}
      children={
        <View>
          {permissions?.canSubmitAssignments && (
            <>
              <PrimaryButton
                text="View & Submit Assignment"
                onPress={() => {
                  dispatch(setChosenAssignment(item.id));
                  navigation.navigate("ViewAssignment");
                }}
                style={[{ color: colors.black }, globalStyles.buttonWideStyle]}
              />
            </>
          )}
          {permissions?.canManageAssignments && (
            <View>
              <PrimaryButton
                text="View & Manage Assignment"
                onPress={() => {
                  dispatch(setChosenAssignment(item.id));
                  navigation.navigate("ViewAssignment");
                }}
                style={[globalStyles.buttonWideStyle]}
              />
            </View>
          )}
        </View>
      }
    />
  );

  return (
      <View style={globalStyles.listContainer}>
        {error ? (
        <ErrorContainer message="Failed to load assignments" />
      ) : (
        <FlatList
          data={assignments}
          keyExtractor={(item) => item.id}
          renderItem={renderAssignment}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          contentContainerStyle={ globalStyles.spacingHorizontal}
          ListFooterComponent={
            loading && (
              <LoadingState/>
            )
          }
          ListEmptyComponent={
            <DefaultTextComponent
              text="No assignments available"
              style={{ textAlign: "center" }}
            />
          }
        />
      )}
        {permissions?.canManageAssignments && (
          <CustomFABGroup
            actions={[
              {
                label: "Add Assignment",
                icon: "file",
                onPress: () => navigation.navigate("AddAssignment"),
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

export default AssignmentsScreen;
