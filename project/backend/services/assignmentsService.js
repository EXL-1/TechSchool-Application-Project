import firestoreCore from "../firebase/firestoreCore";
import { deleteSubmissionsByAssignmentId, getSubmissionByAssignmentId } from "./submissionsService";
import { deleteFile } from "../firebase/storageCore";

const COLLECTION_NAME = "courses";
const SUBCOLLECTION_NAME = "modules";
const SUBCOLLECTION_NAME_ASSIGNMENTS = "assignments";

// This function is used to get all assignments for a module in a course
export const getAssignments = async (courseId, moduleId) => {
  if (!courseId || !moduleId) {
    throw new Error("Course ID and module ID are required.");
  }
  try {
    const assignments = await firestoreCore.getSubcollection(
      `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
      SUBCOLLECTION_NAME_ASSIGNMENTS
    );
    console.log(`Successfully fetched assignments for course ${courseId} and module ${moduleId}.`);
    return assignments;
  } catch (error) {
    console.error("Error fetching assignments:", error);
    throw error;
  }
};

// This function is used to get an assignment by its ID
export const getAssignmentById = async (courseId, moduleId, assignmentId) => {
  if (!courseId || !moduleId || !assignmentId) {
    throw new Error("Course ID, module ID, and assignment ID are required.");
  }
  try {
    const assignment = await firestoreCore.getSubcollectionById(
      `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
      SUBCOLLECTION_NAME_ASSIGNMENTS,
      assignmentId
    );
    console.log(`Successfully fetched assignment ${assignmentId} for course ${courseId} and module ${moduleId}.`);
    return assignment;
  } catch (error) {
    console.error("Error fetching assignment:", error);
    throw error;
  }
};

// This function is used to add a new assignment to a module in a course
export const addAssignment = async (courseId, moduleId, assignmentData) => {
  if (!courseId || !moduleId || !assignmentData) {
    throw new Error("Course ID, module ID, and assignment data are required.");
  }
  try {
    const newAssignment = await firestoreCore.addToSubcollection(
      `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
      SUBCOLLECTION_NAME_ASSIGNMENTS,
      assignmentData
    );
    console.log(`Successfully added assignment to course ${courseId} and module ${moduleId}.`);
    return newAssignment;
  } catch (error) {
    console.error("Error adding assignment:", error);
    throw error;
  }
};

// This function is used to update an assignment
export const updateAssignment = async (courseId, moduleId, assignmentId, assignmentData) => {
  if (!courseId || !moduleId || !assignmentId || !assignmentData) {
    throw new Error("Course ID, module ID, assignment ID, and assignment data are required.");
  }
  try {
    const updatedAssignment = await firestoreCore.updateSubcollection(
      `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
      SUBCOLLECTION_NAME_ASSIGNMENTS,
      assignmentId,
      assignmentData
    );
    console.log(`Successfully updated assignment ${assignmentId} for course ${courseId} and module ${moduleId}.`);
    return updatedAssignment;
  } catch (error) {
    console.error("Error updating assignment:", error);
    throw error;
  }
};

// This function is used to delete an assignment and all related data (submissions and files)
export const deleteAssignment = async (courseId, moduleId, assignmentId) => {
  if (!courseId || !moduleId || !assignmentId) {
    throw new Error("Course ID, module ID, and assignment ID are required.");
  }

  try {
    // Delete all submissions related to the assignment
    await deleteSubmissionsByAssignmentId(assignmentId);

    // Delete the assignment
    await firestoreCore.deleteSubcollection(
      `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
      SUBCOLLECTION_NAME_ASSIGNMENTS,
      assignmentId
    );

    console.log(`Assignment ${assignmentId} and all related submissions and files are successfully delted.`);
  } catch (error) {
    console.error("Error deleting assignment and additional data:", error);
    throw error;
  }
};

// This function is used to get all assignments for a module ID 
export const getAssignmentsByModuleId = async (courseId, moduleId) => {
  if (!courseId || !moduleId) {
    throw new Error("Course ID and module ID are required.");
  }
  try {
    const assignments = await getAssignments(courseId, moduleId);
    console.log(`Successfully fetched assignments for module ${moduleId} in course ${courseId}.`);
    return assignments;
  } catch (error) {
    console.error("Error fetching assignments by module ID:", error);
    throw error;
  }
}

