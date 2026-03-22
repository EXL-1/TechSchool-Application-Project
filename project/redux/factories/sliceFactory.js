import { createSlice } from "@reduxjs/toolkit";

// https://www.youtube.com/watch?v=oKvF8jcSwIg <- Additional Learning by these videos and resources 
// https://www.youtube.com/watch?v=af4N8xJN3iU
// https://www.youtube.com/watch?v=xn2V8tvN4cM 
// https://www.youtube.com/watch?v=Z-abCkTu7dQ
// https://www.youtube.com/watch?v=T6OrWRmWGTI
// https://www.geeksforgeeks.org/react-redux-hooks-useselector-and-usedispatch/
// https://redux-toolkit.js.org/usage/usage-guide

// Please Note: I did struggle with this code, but I was able to understand it with the help of ChatGPT
// ChatGPT helped to fix and optimise this code to be able to reduce the amount of repeated code in slices
// Also Recommended me to use Redux Toolkit, Slices, and Thunks for better state management

// This was created to avoid repeating the same reducers in different slices
export const handleCommonReducers = (builder, fetchThunk) => {

  // Extra Reducers for the slice
  builder
  // This is the pending state for fetching data from fetchThunk
    .addCase(fetchThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    })

    // This is the fulfilled state for fetching data from fetchThunk
    // This will set the collections, ids, and loading state
    .addCase(fetchThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.collections = action.payload.reduce((result, collection) => {
        result[collection.id] = collection;
        return result;
      }, {});
      state.ids = action.payload.map((collection) => collection.id);
    })

    // This is the rejected state for fetching data from fetchThunk
    // This will set the error and loading state
    .addCase(fetchThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
};

// Factory to create slices for collections helping to reduce repeated code
export const createCollectionSlice = (name, fetchThunk) => {

  // Slice Initial State for the collection
  const initialState = {
    collections: {},
    ids: [],
    selectedId: null,
    loading: false,
    error: null,
  };

  // Create the slice for the collection with the name, initial state, and reducers
  // Allowing for the selectedId to be set and for the state to be cleared
  return createSlice({
    name,
    initialState,
    reducers: {
      setSelectedId(state, action) {
        state.selectedId = action.payload;
      },
      clear(state) {
        state.collections = {};
        state.ids = [];
        state.selectedId = null;
        state.loading = false;
        state.error = null;
      },
    },

    // Extra Reducers for the slice
    extraReducers: (builder) => handleCommonReducers(builder, fetchThunk),
  });
};

// This code was created to avoid repeating the same extra reducers in different slices
export const createExtraReducers = (collectionSlice, {createThunk, editThunk, removeThunk}) => {
  // Extra Reducers for the slice 

  collectionSlice.extraReducers = (builder) => {
  builder

  // This is the fulfilled state for creating a new collection
  .addCase(createThunk.fulfilled, (state, action) => {
      const newCollection = action.payload;
      state.collections[newCollection.id] = newCollection;
      state.ids.push(newCollection.id);
  })

  // This is the fulfilled state for editing a collection
  .addCase(editThunk.fulfilled, (state, action) => {
      const updatedCollection = action.payload;
      state.collections[updatedCollection.id] = updatedCollection;
  })

  // This is the fulfilled state for removing a collection
  .addCase(removeThunk.fulfilled, (state, action) => {
      const { id } = action.payload;
      delete state.collections[id];
      state.ids = state.ids.filter((collectionId) => collectionId !== id);
  })
}
};