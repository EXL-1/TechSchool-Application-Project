import firestoreCore from "../firebase/firestoreCore";
import { deleteFile } from "../firebase/storageCore";

const COLLECTION_NAME = "courses";
const SUBCOLLECTION_NAME = "modules";
const SUBCOLLECTION_NAME_RESOURCES = "resources";

// This function is used to get all resources for a module in a course
export const getResources = async (courseId, moduleId) => {
    if (!courseId || !moduleId) {
        throw new Error("Course ID and module ID are required.");
    }
    try {
        const resources = await firestoreCore.getSubcollection(
            `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
            SUBCOLLECTION_NAME_RESOURCES
        );
        console.log(`Resources for course ID ${courseId} and module ID ${moduleId} fetched successfully.`);
        return resources;
    } catch (error) {
        console.error(`Error fetching resources for course ID ${courseId} and module ID ${moduleId}:`, error.message);
        throw error;
    }
};

// This function is used to get a resource by its ID
export const getResourceById = async (courseId, moduleId, resourceId) => {
    if (!courseId || !moduleId || !resourceId) {
        throw new Error("Course ID, module ID, and resource ID are required.");
    }
    try {
        const resource = await firestoreCore.getSubcollectionById(
            `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
            SUBCOLLECTION_NAME_RESOURCES,
            resourceId
        );
        console.log(`Resource with ID ${resourceId} fetched successfully.`);
        return resource;
    } catch (error) {
        console.error(`Error fetching resource with ID ${resourceId}:`, error.message);
        throw error;
    }
};

// This function is used to add a new resource to a module in a course
export const addResource = async (courseId, moduleId, resourceData) => {
    if (!courseId || !moduleId || !resourceData) {
        throw new Error("Course ID, module ID, and resource data are required.");
    }
    try {
        const addedResource = await firestoreCore.addToSubcollection(
            `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
            SUBCOLLECTION_NAME_RESOURCES,
            resourceData
        );
        console.log(`Resource added successfully".`);
        return addedResource;
    } catch (error) {
        console.error(`Error adding resource:`, error.message);
        throw error;
    }
};

// This function is used to update a resource in a module in a course
export const updateResource = async (courseId, moduleId, resourceId, resourceData) => {
    if (!courseId || !moduleId || !resourceId || !resourceData) {
        throw new Error("Course ID, module ID, resource ID, and resource data are required.");
    }
    try {
        await firestoreCore.updateSubcollection(
            `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
            SUBCOLLECTION_NAME_RESOURCES,
            resourceId,
            resourceData
        );
        console.log(`Resource with ID ${resourceId} updated successfully.`);
    } catch (error) {
        console.error(`Error updating resource with ID ${resourceId}:`, error.message);
        throw error;
    }
};

// This function is used to delete a resource and its file from Firebase Storage
export const deleteResource = async (courseId, moduleId, resourceId) => {
    if (!courseId || !moduleId || !resourceId) {
        throw new Error("course ID, module ID, and resource ID are required.");
    }

    try {
        // Fetch the resource document to get the fileURL
        const resourceData = await getResourceById(courseId, moduleId, resourceId);

        // Check if the fileURL exists and delete the file from Firebase Storage
        if (resourceData && resourceData.fileName) {
            const filePath = `${SUBCOLLECTION_NAME_RESOURCES}/${resourceData.fileName}`;
            await deleteFile(filePath);
        }

        // Delete the resource document from Firestore
        await firestoreCore.deleteSubcollection(
            `${COLLECTION_NAME}/${courseId}/${SUBCOLLECTION_NAME}/${moduleId}`,
            SUBCOLLECTION_NAME_RESOURCES,
            resourceId
        );

        console.log(`Resource with ID "${resourceId}" deleted successfully.`);
    } catch (error) {
        console.error(`Error deleting resource with ID "${resourceId}":`, error.message);
        throw error;
    }
};