import React, { useState, useEffect } from "react";
import {
  View,
  Alert,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import DropDownPicker from "react-native-dropdown-picker";
import {
  selectChosenCourse,
  createCourse,
  editCourse,
  removeCourse,
} from "../../../redux/slices/coursesSlice";
import { useCurrentUser } from "../../../utils/authUtils";
import { globalStyles } from "../../../styles/globalStyles";
import {
  PrimaryButton,
  DefaultTextComponent,
  InputComponent,
  HeaderComponent,
  CircularButton,
} from "../../../components/ComponentExports";
import { validateEmptyFields } from "../../../utils/validationUtils";
import { handleQuitWithDelete } from "../../../utils/firestoreUtils";
import {
  getAllUsers,
  getUserByEmail,
} from "../../../backend/services/usersService";

// This screen is used to edit or add a course
const EditAddCourseScreen = ({ navigation, route }) => {
  const { mode } = route.params || {};
  const dispatch = useDispatch();
  const user = useCurrentUser();

  const selectedCourse = useSelector(selectChosenCourse);

  const [courseName, setCourseName] = useState("");
  const [courseLeader, setCourseLeader] = useState("");
  const [courseDescription, setCourseDescription] = useState("");
  const [students, setStudents] = useState([]);
  const [staff, setStaff] = useState([]);
  const [allUsers, setAllUsers] = useState([]);

  const [openStudentList, setOpenStudentList] = useState(false);
  const [openStaffList, setOpenStaffList] = useState(false);

  // Set the course data if in edit mode
  useEffect(() => {
    if (mode === "edit" && selectedCourse) {
      setCourseName(selectedCourse.courseName);
      setCourseLeader(selectedCourse.courseLeader);
      setCourseDescription(selectedCourse.courseDescription);
      setStudents(selectedCourse.students || []);
      setStaff(selectedCourse.staff || []);
    }

    const fetchUsers = async () => {
      try {
        const users = await getAllUsers();
        setAllUsers(users);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, [mode, selectedCourse]);

  // Validate the course data
  const validateData = async () => {
    const fields = [
      { label: "Course Name", value: courseName },
      { label: "Course Description", value: courseDescription },
      { label: "Course Leader", value: courseLeader },
    ];
    const validation = validateEmptyFields(fields);

    if (!validation.valid) {
      Alert.alert("Validation Error", validation.message);
      return false;
    }

    // Validate students array
    if (!students || students.length === 0) {
      Alert.alert("Validation Error", "Please select at least one student.");
      return false;
    }

    // Validate staff array
    if (!staff || staff.length === 0) {
      Alert.alert(
        "Validation Error",
        "Please select at least one staff member."
      );
      return false;
    }

    // Validate lecturer email
    try {
      const courseLecturer = await getUserByEmail(courseLeader.toLowerCase());
      if (!courseLecturer) {
        Alert.alert("Data Error", "The lecturer email provided was not found.");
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

  // Handle the form submission for the course
  const handleFormSubmit = async () => {
    const isValid = await validateData();
    if (!isValid) {
      return;
    }
    const baseCourseData = {
      courseName,
      courseLeader,
      courseDescription,
      students,
      staff,
    };

    const additionalCourseData =
      mode !== "edit"
        ? {
            createdAt: new Date().toISOString(),
            createdBy: user?.email,
          }
        : {};

    const courseData = { ...baseCourseData, ...additionalCourseData };
    
    // Create or edit the course
    if (mode === "edit" && selectedCourse) {
      dispatch(
        editCourse({
          courseId: selectedCourse.id,
          courseData,
        })
      )
        .then(() => {
          Alert.alert("Success", `Course "${courseName}" updated!`);
          navigation.goBack();
        })
        .catch(() => {
          Alert.alert("Error", "Failed to update course.");
        });
    } else {
      dispatch(createCourse(courseData))
        .then(() => {
          Alert.alert("Success", `Course "${courseName}" created!`);
          navigation.goBack();
        })
        .catch(() => {
          Alert.alert("Error", "Failed to create course.");
        });
    }
  };

  // Handle quit or deletion of the course
  const handleDelete = () => {
    handleQuitWithDelete({
      selectedItem: selectedCourse,
      selectedItemName: selectedCourse?.courseName,
      dispatchAction: () => dispatch(removeCourse(selectedCourse.id)),
      navigation: navigation.goBack,
      mode,
      item: "Course",
    });
  };

  // Render the screen components
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={globalStyles.centeredContainer}>
        <HeaderComponent
          text={mode === "edit" ? "Edit Course" : "Add Course"}
        />

        <InputComponent
          label="Course Name"
          value={courseName}
          onChangeText={setCourseName}
          style={globalStyles.mediumWide}
        />

        <InputComponent
          label="Course Leader"
          value={courseLeader}
          onChangeText={setCourseLeader}
          style={globalStyles.mediumWide}
        />

        <InputComponent
          placeholder="Course Description"
          value={courseDescription}
          onChangeText={setCourseDescription}
          multiline={true}
          style={[globalStyles.mediumWide]}
        />

        <DropDownPicker
          open={openStudentList}
          value={students}
          items={allUsers
            .filter((user) => user.role === "student")
            .map((user) => ({ label: user.name, value: user.id }))}
          setOpen={setOpenStudentList}
          setValue={setStudents}
          multiple={true}
          dropDownDirection="TOP"
          mode="BADGE"
          placeholder="Select Students"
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
          open={openStaffList}
          value={staff}
          items={allUsers
            .filter((user) => user.role === "staff")
            .map((user) => ({ label: user.name, value: user.id }))}
          setOpen={setOpenStaffList}
          setValue={setStaff}
          multiple={true}
          dropDownDirection="TOP"
          mode="BADGE"
          placeholder="Select Staff"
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
          text={mode === "edit" ? "Update Course" : "Create Course"}
          onPress={handleFormSubmit}
          style={[globalStyles.tight, { marginTop: 16 }]}
        />

        <CircularButton
          text={mode === "edit" ? "Delete Course" : "Cancel and Go Back"}
          onPress={handleDelete}
          style={[globalStyles.tight, globalStyles.buttonReturn]}
        />
      </View>
    </TouchableWithoutFeedback>
  );
};

export default EditAddCourseScreen;
