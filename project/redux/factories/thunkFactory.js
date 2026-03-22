import { createAsyncThunk } from "@reduxjs/toolkit";

// https://www.youtube.com/watch?v=oKvF8jcSwIg <- Additional Learning by these videos and resources 
// https://www.youtube.com/watch?v=af4N8xJN3iU
// https://www.youtube.com/watch?v=xn2V8tvN4cM 
// https://www.youtube.com/watch?v=Z-abCkTu7dQ
// https://www.youtube.com/watch?v=T6OrWRmWGTI
// https://www.geeksforgeeks.org/react-redux-hooks-useselector-and-usedispatch/
// https://redux-toolkit.js.org/usage/usage-guide

// ChatGPT Recommended me to use Redux Toolkit, Slices, and Thunks for better state management
// ChatGPT also helped me to understand the concepts of selectors, slices, and thunks

// Create a fetch thunk for a given service function
export const createServiceThunk = (name, serviceFunction) => 
  createAsyncThunk(name, async (args, { rejectWithValue }) => {
    try {
      return await serviceFunction(args);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  });