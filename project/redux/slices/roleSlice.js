import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import firestoreCore from "../../backend/firebase/firestoreCore";
import { getPermissionsForUser, getMediaPermissions } from "../../utils/permissionsUtils";

// This function is used to fetch the role for a given user ID
export const fetchRole = createAsyncThunk("role/fetchRole", async (uid) => {
  try {
    console.log(`Fetching roles for user ID: ${uid}`);
    const userData = await firestoreCore.getById("users", uid);

    if (!userData) {
      throw new Error("User data not found.");
    }

    console.log("Fetched user data:", userData);

    const role = userData.role || "unknown";
    const subRole = userData.subRole || "unknown";
    const permissions = getPermissionsForUser(
      role.toLowerCase(),
      subRole.toLowerCase()
    );

    const mediaPermissions = await getMediaPermissions();

    return {
      role,
      subRole,
      permissions,
      mediaPermissions,
    };
  } catch (error) {
    console.error("Error fetching roles:", error.message);
    throw error;
  }
});

// This slice is used to create a role slice for the current user
const roleSlice = createSlice({
  name: "role",
  initialState: {
    role: null,
    subRole: null,
    permissions: {},
    mediaPermissions: {camera: false, media: false},
    loading: false,
    error: null,
  },
  // This reducer is used to clear the role state
  reducers: {
    clearRole: (state) => {
      state.role = null;
      state.subRole = null;
      state.permissions = {};
      state.mediaPermissions = {camera: false, media: false};
      state.error = null;
    },
  },
  // This extra reducer is used to handle the fetchRole thunk
  extraReducers: (builder) => {
    builder
      .addCase(fetchRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRole.fulfilled, (state, action) => {
        state.loading = false;
        state.role = action.payload.role;
        state.subRole = action.payload.subRole;
        state.permissions = action.payload.permissions;
        state.mediaPermissions = action.payload.mediaPermissions;
        state.error = null;

        if (process.env.NODE_ENV === "development") {
          console.log("Fetched Role:", action.payload.role);
          console.log("Fetched SubRole:", action.payload.subRole);
          console.log("Fetched Permissions:", action.payload.permissions);
          console.log("Fetched Media Permissions:", action.payload.mediaPermissions);
        }
        
      })
      .addCase(fetchRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearRole } = roleSlice.actions;
export default roleSlice.reducer;
