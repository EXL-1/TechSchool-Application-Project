import firestoreCore from "../firebase/firestoreCore";
import { getUserById } from "./usersService";
import { deleteModule, getModules } from "./modulesService";

const COLLECTION_NAME = "courses";

// This function is used to get all courses from the database
export const getAllCourses = async () => {
  if (!COLLECTION_NAME) {
    throw new Error("Collection name is required.");
  }
  try {
    const courses = await firestoreCore.getAll(COLLECTION_NAME);
    console.log("Successfully fetched all courses.");
    return courses;
  } catch (error) {
    console.error("Error fetching all courses:", error);
    throw error;
  }
};

// This function is used to get a course by its ID
export const getCourseById = async (courseId) => {
  if (!courseId) {
    throw new Error("Course ID is required.");
  }
  try {
    const course = await firestoreCore.getById(COLLECTION_NAME, courseId);
    console.log(`Successfully fetched course with ID ${courseId}.`);
    return course;
  } catch (error) {
    console.error(`Error fetching course with ID ${courseId}:`, error);
    throw error;
  }
};

// This function is used to add a new course
export const addCourse = async (course) => {
  if (!course) {
    throw new Error("Course data is required.");
  }
  try {
    const addedCourse = await firestoreCore.add(COLLECTION_NAME, course);
    console.log("Successfully added a new course.");
    return addedCourse;
  } catch (error) {
    console.error("Error adding a new course:", error);
    throw error;
  }
};

// This function is used to update a course
export const updateCourse = async (courseId, course) => {
  if (!courseId || !course) {
    throw new Error("Course ID and course data are required.");
  }
  try {
    const updatedCourse = await firestoreCore.update(
      COLLECTION_NAME,
      courseId,
      course
    );
    console.log(`Successfully updated course with ID ${courseId}.`);
    return updatedCourse;
  } catch (error) {
    console.error(`Error updating course with ID ${courseId}:`, error);
    throw error;
  }
};

// This function is used to delete a course
export const deleteCourse = async (courseId) => {
  if (!courseId) {
    throw new Error("Course ID is required.");
  }
  try {
    // Fetch all modules related to the course
    const modules = await getModules(courseId);

    // Delete each module
    for (const module of modules) {
      await deleteModule(courseId, module.id);
    }

    // Delete the course
    await firestoreCore.delete(COLLECTION_NAME, courseId);
    console.log(
      `Successfully deleted course with ID ${courseId} and all related modules.`
    );
  } catch (error) {
    console.error(`Error deleting course with ID ${courseId}:`, error);
    throw error;
  }
};

// This function is used to get courses by user ID
export const getCoursesByUserId = async (userId) => {
  if (!userId) {
    throw new Error("User ID is required");
  }

  try {
    const allCourses = await getAllCourses();

    // Filter courses where the user's ID is in the students & staff array
    const courses = allCourses.filter(
      (course) =>
        (Array.isArray(course.students) && course.students.includes(userId)) ||
        (Array.isArray(course.staff) && course.staff.includes(userId))
    );

    console.log(`Successfully fetched courses for user ID ${userId}`);
    return courses;
  } catch (error) {
    console.error(`Error fetching courses for user ID ${userId}:`, error);
    throw error;
  }
};

// This function is used to fetch courses based on user role and permissions
export const fetchCoursesByRole = async ({ userId, permissions }) => {
  if (!userId || !permissions) {
    throw new Error("User ID and permissions are required.");
  }

  try {
    if (permissions.canManageCourses || permissions.canAccessAllCourses) {
      return await getAllCourses();
    }

    const courseData = await getCoursesByUserId(userId);

    if (!courseData || courseData.length === 0) {
      console.warn("No courses found for user.");
      return [];
    }

    return courseData;
  } catch (error) {
    console.error("Error fetching courses by role:", error);
    throw error;
  }
};
