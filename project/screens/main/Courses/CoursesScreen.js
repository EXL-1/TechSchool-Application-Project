import { useState, useEffect } from "react";
import { View, FlatList, ActivityIndicator } from "react-native";
import { globalStyles } from "../../../styles/globalStyles";
import { useDispatch, useSelector } from "react-redux";
import { clearModules } from "../../../redux/slices/modulesSlice";
import {
  HeaderComponent,
  DefaultTextComponent,
  WithLoadingAndError,
  PrimaryButton,
  CustomFABGroup,
  CardComponent,
  CustomFAB,
  LoadingState,
  ErrorContainer,
} from "../../../components/ComponentExports";
import {
  selectAllCourses,
  selectCoursesError,
  selectCoursesLoading,
} from "../../../redux/slices/coursesSlice";
import { colors } from "../../../styles/colors";
import {
  fetchCourses,
  setChosenCourse,
} from "../../../redux/slices/coursesSlice";
import { useRefreshData } from "../../../utils/firestoreUtils";
import { useAuthDetails, useCurrentUser } from "../../../utils/authUtils";
import AssignmentsScreen from "../Assignments/AssignmentsScreen";

// This screen is used to display the courses available to the user
const CoursesScreen = ({ navigation }) => {
  const dispatch = useDispatch();

  const courses = useSelector(selectAllCourses);
  const loading = useSelector(selectCoursesLoading);
  const error = useSelector(selectCoursesError);

  const user = useCurrentUser();
  const { permissions } = useAuthDetails();

  // Live Reloading with thorough data validation
  useRefreshData(
    fetchCourses,
    user?.uid && permissions ? { userId: user.uid, permissions } : null,
    [user?.uid, permissions, dispatch]
  );

  // Render the course card
  const renderItem = ({ item }) => (
    <CardComponent
      title={item.courseName}
      description={item.courseDescription}
      children={
        <View>
          <PrimaryButton
            text="View Course"
            onPress={() => {
              dispatch(clearModules());
              dispatch(setChosenCourse(item.id));
              navigation.navigate("Modules");
            }}
            style={[{ color: colors.black }, globalStyles.buttonWideStyle]}
          />

          {permissions?.canManageCourses && (
            <PrimaryButton
              text="Edit Course"
              onPress={() => {
                dispatch(setChosenCourse(item.id));
                navigation.navigate("EditCourse");
              }}
              style={[{ color: colors.black }, globalStyles.buttonWideStyle]}
            />
          )}
        </View>
      }
    />
  );

  // Show the courses list
  return (
    <View style={[globalStyles.listContainer]}>
      <HeaderComponent text="Courses List" style={globalStyles.spacingBottom} />
      {error ? (
        <ErrorContainer message="Failed to load courses" />
      ) : (
        <FlatList
          data={courses}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={globalStyles.spacingHorizontal}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          ListFooterComponent={loading && <LoadingState />}
          ListEmptyComponent={
            <DefaultTextComponent
              text="No courses available"
              style={{ textAlign: "center" }}
            />
          }
        />
      )}
      {permissions?.canManageCourses && (
        <CustomFAB
          icon="plus"
          onPress={() => navigation.navigate("AddCourse")}
        />
      )}

      {permissions?.canManageCourses && (
        <CustomFABGroup
          actions={[
            permissions?.canManageUsers && (
            {
              label: "Create User",
              icon: "account",
              onPress: () => navigation.navigate("AddUser"),
            }
          ),
            {
              label: "Create Course",
              icon: "book",
              onPress: () => navigation.navigate("AddCourse"),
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

export default CoursesScreen;
