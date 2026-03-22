import { createCollectionSlice, createExtraReducers } from "../factories/sliceFactory";
import { createCollectionSelectors } from "../factories/selectorFactory";
import { createServiceThunk } from "../factories/thunkFactory";
import {
  getSubmissions,
  addSubmission,
  updateSubmission,
  deleteSubmission,
  getSubmissionsByAssignmentId,
  getSubmissionsByAssignmentIdAndUserId,
} from "../../backend/services/submissionsService";

// This Function is used to fetch submissions for a given assignment ID
export const fetchSubmissions = createServiceThunk(
  "submissions/fetchSubmissions",
  async () => {
    try {
      return await getSubmissions();
    } catch (error) {
      throw new Error(`Failed to fetch submissions: ${error.message}`);
    }
  }
);

// This Function is used to create a submission for a given submission data
export const createSubmission = createServiceThunk(
  "submissions/createSubmission",
  async ( submissionData ) => {
    try {
      return await addSubmission(submissionData);
    } catch (error) {
      throw new Error(`Failed to create submission: ${error.message}`);
    }
  }
);

// This Function is used to edit a submission for a given submission ID, and submission data
export const editSubmission = createServiceThunk(
  "submissions/editSubmission",
  async ({submissionId, submissionData }) => {
    try {
      return await updateSubmission(submissionId, submissionData);
    } catch (error) {
      throw new Error(`Failed to edit submission: ${error.message}`);
    }
  }
);

// This Function is used to remove a submission for a given submission ID
export const removeSubmission = createServiceThunk(
  "submissions/removeSubmission",
  async ({submissionId }) => {
    try {
      return await deleteSubmission(submissionId);
    } catch (error) {
      throw new Error(`Failed to remove submission: ${error.message}`);
    }
  }
);

// This slice is used to create a collection slice for submissions
const submissionsSlice = createCollectionSlice("submissions", fetchSubmissions);

// This function is used to create extra reducers for submissions CRUD operations
createExtraReducers(submissionsSlice, { 
  createThunk: createSubmission,
  editThunk: editSubmission,
  removeThunk: removeSubmission,
});

// This is used to create selectors for to set and clear the chosen submission
export const { setSelectedId: setChosenSubmission, clear: clearSubmissions } =
  submissionsSlice.actions;

// This to set the state for the submissions
const selectSubmissionsState = (state) => state.submissions;
export const {
  selectAll: selectAllSubmissions,
  selectChosenCollection: selectChosenSubmission,
  selectLoading: selectSubmissionsLoading,
  selectError: selectSubmissionsError,
} = createCollectionSelectors(selectSubmissionsState);

export default submissionsSlice.reducer;
