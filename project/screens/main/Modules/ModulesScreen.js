import { useState, useEffect } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchModules,
  selectModulesError,
  selectModulesLoading,
  selectAllModules,
  setChosenModule,
} from "../../../redux/slices/modulesSlice";
import { clearAssignments } from "../../../redux/slices/assignmentsSlice";
import { clearResources } from "../../../redux/slices/resourcesSlice";
import { selectChosenCourse } from "../../../redux/slices/coursesSlice";
import { globalStyles } from "../../../styles/globalStyles";
import {
  HeaderComponent,
  DefaultTextComponent,
  PrimaryButton,
  CardComponent,
  ErrorContainer,
  ModalBoxComponent,
  CustomFAB,
  LoadingState,
} from "../../../components/ComponentExports";
import { colors } from "../../../styles/colors";
import { useRefreshData } from "../../../utils/firestoreUtils";
import { useAuthDetails, useCurrentUser } from "../../../utils/authUtils";

// This screen is used to display the modules available to the user
const ModulesScreen = ({ navigation }) => {
  const [infoVisible, setInfoVisible] = useState(false);
  const { permissions } = useAuthDetails();

  const dispatch = useDispatch();

  const selectedCourse = useSelector(selectChosenCourse);
  const modules = useSelector(selectAllModules);
  const loading = useSelector(selectModulesLoading);
  const error = useSelector(selectModulesError);

  // Live Reloading with thorough data validation
  useRefreshData(fetchModules, selectedCourse?.id ? selectedCourse.id : null, [
    selectedCourse,
    dispatch,
  ]);

  // Render the module card
  const renderItem = ({ item }) => (
    <CardComponent
      title={item.moduleName}
      description={item.moduleDescription}
      children={
        <View>
          <PrimaryButton
            text="View Module Details"
            onPress={() => {
              dispatch(clearAssignments());
              dispatch(clearResources());
              dispatch(setChosenModule(item.id));
              navigation.navigate("ModuleDetails");
            }}
            style={[{ color: colors.black }, globalStyles.buttonWideStyle]}
          />

          {permissions?.canManageModules && (
            <PrimaryButton
              text="Manage Module"
              onPress={() => {
                dispatch(setChosenModule(item.id));
                navigation.navigate("EditModule");
              }}
              style={[{ color: colors.black }, globalStyles.buttonWideStyle]}
            />
          )}
        </View>
      }
    />
  );

  // Show the modules list
  return (
    <View style={globalStyles.listContainer}>
      <HeaderComponent
        text={`${selectedCourse?.courseName || "Modules"}`}
        infoIcon={true}
        onInfoPress={() => setInfoVisible(true)}
        style={globalStyles.spacingBottom}
      />

      <ModalBoxComponent
        title="Course Information"
        visible={infoVisible}
        setVisible={setInfoVisible}
        onClose={() => setInfoVisible(false)}
      >
        <DefaultTextComponent
          text={`Course: ${selectedCourse?.courseName || "N/A"}`}
          style={[globalStyles.centeredText]}
        />
        <DefaultTextComponent
          text={`Course Leader: ${selectedCourse?.courseLeader || "N/A"}`}
          style={[globalStyles.centeredText]}
        />
        <DefaultTextComponent
          text={`Description: ${
            selectedCourse?.courseDescription || "No description available"
          }`}
          style={[globalStyles.centeredText, { marginBottom: 15 }]}
        />
      </ModalBoxComponent>
      {error ? (
        <ErrorContainer message="Failed to load modules" />
      ) : (
        <FlatList
          data={modules}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[globalStyles.spacingHorizontal]}
          initialNumToRender={5}
          maxToRenderPerBatch={5}
          windowSize={5}
          ListFooterComponent={loading && <LoadingState />}
          ListEmptyComponent={
            <DefaultTextComponent
              text="No modules available"
              style={{ textAlign: "center" }}
            />
          }
        />
      )}
      {permissions?.canManageModules && (
        <CustomFAB
          icon="plus"
          onPress={() => navigation.navigate("AddModule")}
        />
      )}
    </View>
  );
};

export default ModulesScreen;
