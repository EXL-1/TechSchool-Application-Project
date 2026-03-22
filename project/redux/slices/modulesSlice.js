import { createCollectionSlice, createExtraReducers } from "../factories/sliceFactory";
import { createCollectionSelectors } from "../factories/selectorFactory";
import { createServiceThunk } from "../factories/thunkFactory";
import {
  getModules,
  addModule,
  updateModule,
  deleteModule,
} from "../../backend/services/modulesService";

// This Function is used to fetch modules for a given course ID
export const fetchModules = createServiceThunk(
  "modules/fetchModules",
  async (courseId) => {
    try {
      return await getModules(courseId);
    } catch (error) {
      throw new Error(`Failed to fetch modules: ${error.message}`);
    }
  }
);

// This Function is used to create a module for a given course ID and module data
export const createModule = createServiceThunk(
  "modules/createModule",
  async ({ courseId, moduleData }) => {
    try {
      return await addModule(courseId, moduleData);
    } catch (error) {
      throw new Error(`Failed to create module: ${error.message}`);
    }
  }
);

// This Function is used to edit a module for a given course ID, module ID, and module data
export const editModule = createServiceThunk(
  "modules/editModule",
  async ({ courseId, moduleId, moduleData }) => {
    try {
      return await updateModule(courseId, moduleId, moduleData);
    } catch (error) {
      throw new Error(`Failed to edit module: ${error.message}`);
    }
  }
);

// This Function is used to remove a module for a given course ID and module ID
export const removeModule = createServiceThunk(
  "modules/removeModule",
  async ({ courseId, moduleId }) => {
    try {
      return await deleteModule(courseId, moduleId);
    } catch (error) {
      throw new Error(`Failed to remove module: ${error.message}`);
    }
  }
);

// This slice is used to create a collection slice for modules
const modulesSlice = createCollectionSlice("modules", fetchModules);

// This function is used to create extra reducers for modules CRUD operations
createExtraReducers(modulesSlice, { 
  createThunk: createModule,
  editThunk: editModule,
  removeThunk: removeModule,
});

// This is used to create selectors for to set and clear the chosen module
export const { setSelectedId: setChosenModule, clear: clearModules } =
  modulesSlice.actions;

// This to set the state for the modules
const selectModulesState = (state) => state.modules;
export const {
  selectAll: selectAllModules,
  selectChosenCollection: selectChosenModule,
  selectLoading: selectModulesLoading,
  selectError: selectModulesError,
} = createCollectionSelectors(selectModulesState);

export default modulesSlice.reducer;