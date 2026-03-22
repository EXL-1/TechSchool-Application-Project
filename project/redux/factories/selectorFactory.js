import { createSelector } from "@reduxjs/toolkit";

// https://www.youtube.com/watch?v=oKvF8jcSwIg <- Additional Learning by these videos and resources 
// https://www.youtube.com/watch?v=af4N8xJN3iU
// https://www.youtube.com/watch?v=xn2V8tvN4cM 
// https://www.youtube.com/watch?v=Z-abCkTu7dQ
// https://www.youtube.com/watch?v=T6OrWRmWGTI
// https://www.geeksforgeeks.org/react-redux-hooks-useselector-and-usedispatch/
// https://redux-toolkit.js.org/usage/usage-guide

// ChatGPT Recommended me to use Redux Toolkit, Slices, and Thunks for better state management
// ChatGPT also helped me to understand the concepts of selectors, slices, and thunks
// ChatGPT fixed this code by using memoized selectors to prevent unnecessary re-renders

// This was created to avoid repeating the same selectors in different slices

// Factory to create reusable selectors for collection slices
export const createCollectionSelectors = (selectSliceState) => ({
    
  // Selector for all contents within a collection (Preventing unnecessary re-renders)
  selectAll: createSelector([selectSliceState], (sliceState) =>
    sliceState.ids.map((id) => sliceState.collections[id])
  ),

  // Selector for the currently selected collection (Preventing unnecessary re-renders)
  // Fetches by ID from the collections object
  selectChosenCollection: createSelector([selectSliceState], (sliceState) =>
    sliceState.selectedId ? sliceState.collections[sliceState.selectedId] : null
  ),

  // Memoized selector for loading state (Preventing unnecessary re-renders)
  selectLoading: createSelector(
    [selectSliceState],
    (sliceState) => sliceState.loading
  ),

  // Memoized selector for error state (Preventing unnecessary re-renders)
  selectError: createSelector(
    [selectSliceState],
    (sliceState) => sliceState.error
  ),
});
