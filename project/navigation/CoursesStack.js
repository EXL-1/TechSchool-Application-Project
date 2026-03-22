import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { withSafeArea } from "../styles/globalStyles";
import {
  CoursesScreen,
  ModulesScreen,
  SubmitAssignmentScreen,
  EditAddAssignmentScreen,
  ViewAssignmentScreen,
  EditAddResourceScreen,
  ViewResourceScreen,
  EditAddModuleScreen,
  EditAddCourseScreen,
  ViewAssignmentSubmissionsScreen,
  AddUserScreen
} from "../screens/ScreenExports";
import { getStackScreen } from "../utils/navigationUtils";
import ModuleDetailsTopTabs from "./ModuleDetailsTopTabs";

const Stack = createStackNavigator();

// Configuration for the screens in the Courses stack
const screenConfig = [
  { name: "CoursesList", component: withSafeArea(CoursesScreen), title: "Courses" },
  { name: "AddCourse", component: withSafeArea(EditAddCourseScreen), title: "Create Course", parameters: { mode: "add" } },
  { name: "EditCourse", component: withSafeArea(EditAddCourseScreen), title: "Editing Course", parameters: { mode: "edit" } },
  { name: "Modules", component: withSafeArea(ModulesScreen), title: "Modules" },
  { name: "AddModule", component: withSafeArea(EditAddModuleScreen), title: "Create Module", parameters: { mode: "add" } },
  { name: "EditModule", component: withSafeArea(EditAddModuleScreen), title: "Editing Module", parameters: { mode: "edit" } },
  { name: "ModuleDetails", component: ModuleDetailsTopTabs, title: "Module Details" },
  { name: "SubmitAssignment", component: withSafeArea(SubmitAssignmentScreen), title: "Upload Assignment" },
  { name: "AddAssignment", component: withSafeArea(EditAddAssignmentScreen), title: "Create Assignment", parameters: { mode: "add" } },
  { name: "EditAssignment", component: withSafeArea(EditAddAssignmentScreen), title: "Editing Assignment", parameters: { mode: "edit" } },
  { name: "AddResource", component: withSafeArea(EditAddResourceScreen), title: "Create Resource", parameters: { mode: "add" } },
  { name: "EditResource", component: withSafeArea(EditAddResourceScreen), title: "Editing Resource", parameters: { mode: "edit" } },
  { name: "ViewResource", component: withSafeArea(ViewResourceScreen), title: "Viewing Resource" },
  { name: "ViewAssignment", component: withSafeArea(ViewAssignmentScreen), title: "Viewing Assignment"},
  { name: "ViewSubmissions", component: withSafeArea(ViewAssignmentSubmissionsScreen), title: "Assignment Submissions" },
  { name: "AddUser", component: withSafeArea(AddUserScreen), title: "Add User" },
];

// Stack navigator for the Courses
const CoursesStack = () => (
  <Stack.Navigator>
    {screenConfig.map(({ name, component, title, parameters, unmountOnBlur = false }) => (
      <Stack.Screen
        key={name}
        name={name}
        component={component}
        options={{ title, unmountOnBlur }}
        initialParams={parameters}
      />
    ))}
  </Stack.Navigator>
);

export default CoursesStack;
