import { createCollectionSlice, createExtraReducers } from "../factories/sliceFactory";
import { createCollectionSelectors } from "../factories/selectorFactory";
import { createServiceThunk } from "../factories/thunkFactory";
import {
  getAssignments,
  addAssignment,
  updateAssignment,
  deleteAssignment,
} from "../../backend/services/assignmentsService";

// This Function is used to fetch assignments for a given course ID and module ID 
export const fetchAssignments = createServiceThunk(
  "assignments/fetchAssignments",
  async ({ courseId, moduleId }) => {
    try {
      return await getAssignments(courseId, moduleId);
    } catch (error) {
      throw new Error(`Failed to fetch assignments: ${error.message}`);
    }
  }
);

// This Function is used to create an assignment for a given course ID and module ID
// Also for given assignment data
export const createAssignment = createServiceThunk(
  "assignments/createAssignment",
  async ({ courseId, moduleId, assignmentData }) => {
    try {
      return await addAssignment(courseId, moduleId, assignmentData);
    } catch (error) {
      throw new Error(`Failed to create assignment: ${error.message}`);
    }
  }
);

// This Function is used to edit an assignment for a given course ID, module ID, and assignment ID + data
export const editAssignment = createServiceThunk(
  "assignments/editAssignment",
  async ({ courseId, moduleId, assignmentId, assignmentData }) => {
    try {
      return await updateAssignment(
        courseId,
        moduleId,
        assignmentId,
        assignmentData
      );
    } catch (error) {
      throw new Error(`Failed to edit assignment: ${error.message}`);
    }
  }
);

// This Function is used to remove an assignment for a given course ID, module ID, and assignment ID
export const removeAssignment = createServiceThunk(
  "assignments/removeAssignment",
  async ({ courseId, moduleId, assignmentId }) => {
    try {
      return await deleteAssignment(courseId, moduleId, assignmentId);
    } catch (error) {
      throw new Error(`Failed to remove assignment: ${error.message}`);
    }
  }
);

// This slice is used to create a collection slice for assignments
const assignmentsSlice = createCollectionSlice("assignments", fetchAssignments);

// This function is used to create extra reducers for assignments crud operations
createExtraReducers(assignmentsSlice, { 
  createThunk: createAssignment,
  updateThunk: editAssignment,
  deleteThunk: removeAssignment,
});

// This is used to create selectors for to set and clear the chosen assignment
export const { setSelectedId: setChosenAssignment, clear: clearAssignments } =
  assignmentsSlice.actions;

// This to set the state for the assignments
const selectAssignmentState = (state) => state.assignments;
export const {
  selectAll: selectAllAssignments,
  selectChosenCollection: selectChosenAssignment,
  selectLoading: selectAssignmentsLoading,
  selectError: selectAssignmentsError,
} = createCollectionSelectors(selectAssignmentState);

export default assignmentsSlice.reducer;
