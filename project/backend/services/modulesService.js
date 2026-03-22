import firestoreCore from "../firebase/firestoreCore";
import { deleteResource, getResourceById, getResources } from "./resourcesService";
import { deleteAssignment, getAssignments } from "./assignmentsService";

const COLLECTION_NAME = "courses";
const SUBCOLLECTION_NAME = "modules";
const SUBCOLLECTION_NAME_ASSIGNMENTS = "assignments";
const SUBCOLLECTION_NAME_RESOURCES = "resources";

// This function is used to get all modules for a course
export const getModules = async (courseId) => {
    if (!courseId) {
        throw new Error("Course ID is required.");
    }
    try {
        const modules = await firestoreCore.getSubcollection(`${COLLECTION_NAME}/${courseId}`, SUBCOLLECTION_NAME);
        console.log(`Successfully fetched modules with ID ${courseId}`);
        return modules;
    } catch (error) {
        console.error("Error retrieving modules:", error);
        throw error;
    }
};

// This function is used to get a module by its ID
export const getModuleById = async (courseId, moduleId) => {
    if (!courseId || !moduleId) {
        throw new Error("Course ID and Module ID are required.");
    }
    try {
        const module = await firestoreCore.getSubcollectionById(`${COLLECTION_NAME}/${courseId}`, SUBCOLLECTION_NAME, moduleId);
        console.log(`module with ID ${moduleId} from ${courseId} fetched successfully.`);
        return module;
    } catch (error) {
        console.error("Error retrieving module:", error);
        throw error;
    }
};

// This function is used to add a new module to a course
export const addModule = async (courseId, moduleData) => {
    if (!courseId || !moduleData) {
        throw new Error("Course ID and module data are required.");
    }
    try {
        const addedModule = await firestoreCore.addToSubcollection(`${COLLECTION_NAME}/${courseId}`, SUBCOLLECTION_NAME, moduleData);
        console.log(`Successfully added module with ${courseId}.`);
        return addedModule;
    } catch (error) {
        console.error("Error adding module:", error);
        throw error;
    }
};

// This function is used to update a module
export const updateModule = async (courseId, moduleId, moduleData) => {
    if (!courseId || !moduleId || !moduleData) {
        throw new Error("Course ID, module ID, and module data are required.");
    }
    try {
        const updatedModule = await firestoreCore.updateSubcollection(`${COLLECTION_NAME}/${courseId}`, SUBCOLLECTION_NAME, moduleId, moduleData);
        console.log(`Module with ID "${moduleId}" updated successfully.`);
        return updatedModule;
    } catch (error) {
        console.error("Error updating module:", error);
        throw error;
    }
};

// This function is used to delete a module
export const deleteModule = async (courseId, moduleId) => {
    if (!courseId || !moduleId) {
        throw new Error("Course ID and module ID are required.");
    }
    try {
        // Fetch and delete all resources related to the module
        const resources = await getResources(courseId, moduleId);
        for (const resource of resources) {
            await deleteResource(courseId, moduleId, resource.id);
        }

        // Fetch and delete all assignments related to the module
        const assignments = await getAssignments(courseId, moduleId);
        for (const assignment of assignments) {
            await deleteAssignment(courseId, moduleId, assignment.id);
        }

        // Delete the module
        await firestoreCore.deleteSubcollection(`${COLLECTION_NAME}/${courseId}`, SUBCOLLECTION_NAME, moduleId);
        console.log(`Successfully deleted module with ID ${moduleId} and all related resources and assignments.`);
    } catch (error) {
        console.error("Error deleting module and related data:", error);
        throw error;
    }
};

