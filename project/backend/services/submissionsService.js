import firestoreCore from "../firebase/firestoreCore";
import { getUserById } from "./usersService";
import { deleteFile } from "../firebase/storageCore";

const COLLECTION_NAME = "submissions";

// This function is used to get all submissions from the database
export const getSubmissions = async () => {
    if (!COLLECTION_NAME) {
        throw new Error("Collection name is required.");
    }
    try {
        const submissions = await firestoreCore.getAll(COLLECTION_NAME);
        console.log(`Successfully fetched all ${COLLECTION_NAME}.`);
        return submissions;
    } catch (error) {
        console.error(`Error fetching ${COLLECTION_NAME}:`, error);
        throw error;
    }
}

// This function is used to get a submission by its ID
export const getSubmissionById = async (submissionId) => {
    if (!submissionId) {
        throw new Error("Submission ID is required.");
    }
    try {
        const submission = await firestoreCore.getById(COLLECTION_NAME, submissionId);
        console.log(`Successfully fetched submission with ID ${submissionId}.`);
        return submission;
    } catch (error) {
        console.error(`Error fetching submission with ID ${submissionId}:`, error);
        throw error;
    }
};

// Thsi function is used to add a new submission
export const addSubmission = async (submission) => {
    if (!submission) {
        throw new Error("Submission data is required.");
    }
    try {
        const newSubmission = await firestoreCore.add(COLLECTION_NAME, submission);
        console.log("Successfully added a new submission.");
        return newSubmission;
    } catch (error) {
        console.error("Error adding submission:", error);
        throw error;
    }
}

// This function is used to update a submission
export const updateSubmission = async (submissionId, submission) => {
    if (!submissionId || !submission) {
        throw new Error("Submission ID and data are required.");
    }
    try {
        const updatedSubmission = await firestoreCore.update(COLLECTION_NAME, submissionId, submission);
        console.log(`Successfully updated submission with ID ${submissionId}.`);
        return updatedSubmission;
    } catch (error) {
        console.error(`Error updating submission with ID ${submissionId}:`, error);
        throw error;
    }
}

// This function is used to delete a submission
export const deleteSubmission = async (submissionId) => {
    if (!submissionId) {
        throw new Error("Submission ID is required.");
    }
    try {
        await firestoreCore.delete(COLLECTION_NAME, submissionId);
        console.log(`Successfully deleted submission with ID ${submissionId}.`);
    } catch (error) {
        console.error(`Error deleting submission with ID ${submissionId}:`, error);
        throw error;
    }
}

// Delete all submissions by assignment ID
export const deleteSubmissionsByAssignmentId = async (assignmentId) => {
    if (!assignmentId) {
        throw new Error("Assignment ID is required.");
    }
    try {
        const submissions = await getSubmissionsByAssignmentId(assignmentId);
        if (submissions.length > 0) {
            for (const submission of submissions) {
                try {
                    await deleteSubmission(submission.id);
                    if (submission.fileName) {
                        const filePath = `${COLLECTION_NAME}/${assignmentId}/${submission.fileName}`;
                        await deleteFile(filePath);
                      }            
                } catch (error) {
                    console.error(`Error deleting submission ${submission.id}:`, error);
                }
            }
        }
    } catch (error) {
        console.error("Error fetching submissions:", error);
        throw error;
    }
}

// This function is used to get all submissions by user ID
export const getSubmissionsByUserId = async (userId) => {
    if (!userId) {
        throw new Error("User ID is required.");
    }
    try {
        const submissions = await firestoreCore.getByField(COLLECTION_NAME, "userId", userId);
        console.log(`Successfully fetched submissions for user ID ${userId}.`);
        return submissions;
    } catch (error) {
        console.error(`Error fetching submissions for user ID ${userId}:`, error);
        throw error;
    }
}

// This function is used to get all submissions by assignment ID
export const getSubmissionsByAssignmentId = async (assignmentId) => {
    if (!assignmentId) {
        throw new Error("Assignment ID is required.");
    }
    try {
        const submissions = await firestoreCore.getByField(COLLECTION_NAME, "assignmentId", assignmentId);
        console.log(`Successfully fetched submissions for assignment ID ${assignmentId}.`);
        return submissions;
    } catch (error) {
        console.error(`Error fetching submissions for assignment ID ${assignmentId}:`, error);
        throw error;
    }
}

// This function is used to get all submissions by assignment ID and user ID
export const getSubmissionsByAssignmentIdAndUserId = async (assignmentId, userId) => {
    if (!assignmentId || !userId) {
        throw new Error("Assignment ID and user ID are required.");
    }
    try {
        const userSubmissions = await getSubmissionsByUserId(userId);
        const filteredSubmission = userSubmissions.filter(
            (submission) => submission.assignmentId === assignmentId
        );
        return filteredSubmission; 
    } catch (error) {
        console.error("Error fetching submission by assignment ID and user ID:", error);
        throw error;
    }
};
