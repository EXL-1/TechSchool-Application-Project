import { createCollectionSlice, createExtraReducers } from "../factories/sliceFactory";
import { createCollectionSelectors } from "../factories/selectorFactory";
import { createServiceThunk } from "../factories/thunkFactory";
import {
  fetchCoursesByRole,
  getAllCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "../../backend/services/coursesService";

// This Function is used to fetch all courses by user ID and permissions
export const fetchCourses = createServiceThunk(
  "courses/fetchCourses",
  async ({ userId, permissions }) => {
    try {
      return await fetchCoursesByRole({ userId, permissions });
    } catch (error) {
      throw new Error(`Failed to fetch courses: ${error.message}`);
    }
  }
);

// This Function is used to create a course with given course data
export const createCourse = createServiceThunk(
  "courses/createCourse",
  async (courseData) => {
    try {
      return await addCourse(courseData);
    } catch (error) {
      throw new Error(`Failed to create course: ${error.message}`);
    }
  }
);

// This Function is used to edit a course with given course ID and course data
export const editCourse = createServiceThunk(
  "courses/editCourse",
  async ({ courseId, courseData }) => {
    try {
      return await updateCourse(courseId, courseData);
    } catch (error) {
      throw new Error(`Failed to edit course: ${error.message}`);
    }
  }
);

// This Function is used to remove a course with given course ID
export const removeCourse = createServiceThunk(
  "courses/removeCourse",
  async (courseId) => {
    try {
      return await deleteCourse(courseId);
    } catch (error) {
      throw new Error(`Failed to remove course: ${error.message}`);
    }
  }
);

// This slice is used to create a collection slice for courses
const coursesSlice = createCollectionSlice("courses", fetchCourses);

// This function is used to create extra reducers for courses CRUD operations
createExtraReducers(coursesSlice, {
  createThunk: createCourse,
  editThunk: editCourse,
  removeThunk: removeCourse,
});

// This is used to create selectors for to set and clear the chosen course
export const { setSelectedId: setChosenCourse, clear: clearCourses } =
  coursesSlice.actions;

// This to set the state for the courses
const selectCourseState = (state) => state.courses;
export const {
  selectAll: selectAllCourses,
  selectChosenCollection: selectChosenCourse,
  selectLoading: selectCoursesLoading,
  selectError: selectCoursesError,
} = createCollectionSelectors(selectCourseState);

export default coursesSlice.reducer;
