import { createCollectionSlice, createExtraReducers } from "../factories/sliceFactory";
import { createCollectionSelectors } from "../factories/selectorFactory";
import { createServiceThunk } from "../factories/thunkFactory";
import {
  getResources,
  addResource,
  updateResource,
  deleteResource,
} from "../../backend/services/resourcesService";

// This Function is used to fetch resources for a given course ID and module ID
export const fetchResources = createServiceThunk(
  "resources/fetchResources",
  async ({ courseId, moduleId }) => {
    try {
      return await getResources(courseId, moduleId);
    } catch (error) {
      throw new Error(`Failed to fetch resources: ${error.message}`);
    }
  }
);

// This Function is used to create a resource for a given course ID, module ID, and resource data
export const createResource = createServiceThunk(
  "resources/createResource",
  async ({ courseId, moduleId, resourceData }) => {
    try {
      return await addResource(courseId, moduleId, resourceData);
    } catch (error) {
      throw new Error(`Failed to create resource: ${error.message}`);
    }
  }
);

// This Function is used to edit a resource for a given course ID, module ID, resource ID, and resource data
export const editResource = createServiceThunk(
  "resources/editResource",
  async ({ courseId, moduleId, resourceId, resourceData }) => {
    try {
      return await updateResource(courseId, moduleId, resourceId, resourceData);
    } catch (error) {
      throw new Error(`Failed to edit resource: ${error.message}`);
    }
  }
);

// This Function is used to remove a resource for a given course ID, module ID, and resource ID
export const removeResource = createServiceThunk(
  "resources/removeResource",
  async ({ courseId, moduleId, resourceId }) => {
    try {
      return await deleteResource(courseId, moduleId, resourceId);
    } catch (error) {
      throw new Error(`Failed to remove resource: ${error.message}`);
    }
  }
);

// This slice is used to create a collection slice for resources
const resourcesSlice = createCollectionSlice("resources", fetchResources);

// This function is used to create extra reducers for resources CRUD operations
createExtraReducers(resourcesSlice, {
    createThunk: createResource,
    editThunk: editResource,
    removeThunk: removeResource,
});

// This is used to create selectors for to set and clear the chosen resource
export const { setSelectedId: setChosenResource, clear: clearResources } =
  resourcesSlice.actions;

// This to set the state for the resources
const selectResourcesState = (state) => state.resources;
export const {
  selectAll: selectAllResources,
  selectChosenCollection: selectChosenResource,
  selectLoading: selectResourcesLoading,
  selectError: selectResourcesError,
} = createCollectionSelectors(selectResourcesState);

export default resourcesSlice.reducer;
