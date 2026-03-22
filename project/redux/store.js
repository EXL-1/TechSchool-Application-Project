import { configureStore } from '@reduxjs/toolkit';
import roleReducer from './slices/roleSlice';
import coursesReducer from "./slices/coursesSlice";
import modulesReducer from "./slices/modulesSlice";
import resourcesReducer from "./slices/resourcesSlice";
import assignmentsReducer from "./slices/assignmentsSlice";
import submissionsReducer from "./slices/submissionsSlice";

// The Redux store is created here, with reducers from the slices.
const store = configureStore({
  reducer: {
    role: roleReducer, 
    courses: coursesReducer,
    modules: modulesReducer,
    resources: resourcesReducer,
    assignments: assignmentsReducer,
    submissions: submissionsReducer,
  },
});

export default store;