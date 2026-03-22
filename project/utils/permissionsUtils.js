import permissionsMap from "../permissions/permissionsMap";
import * as ImagePicker from "expo-image-picker";

// Check if a user has a specific permission
export const hasPermission = (permissions, action) => {
  return permissions?.[action] || false;
};

// Merge role and subRole permissions
export const mergePermissions = (role, subRole) => {
  const rolePermissions = permissionsMap[role]?.actions || {};
  const subRolePermissions = permissionsMap.staff?.[subRole]?.actions || {};
  return { ...rolePermissions, ...subRolePermissions };
};

// Fetch permissions for a user based on role and subRole
export const getPermissionsForUser = (role, subRole) => {
  return mergePermissions(role, subRole);
};

// Utility function to fetch media permissions
export const getMediaPermissions = async () => {
  try {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    const mediaLibraryPermission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    return {
      camera: cameraPermission.status === "granted",
      media: mediaLibraryPermission.status === "granted",
    };
  } catch (error) {
    console.error("Error fetching media permissions:", error);
    return {
      camera: false,
      media: false,
    };
  }
};