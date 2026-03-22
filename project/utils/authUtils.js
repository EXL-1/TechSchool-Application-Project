import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { useDispatch, useSelector } from "react-redux";
import { auth } from "../backend/firebase/firebaseConfig"; 
import { fetchRole, clearRole } from "../redux/slices/roleSlice";
import { clearCourses } from "../redux/slices/coursesSlice";
import { clearModules } from "../redux/slices/modulesSlice";
import { clearResources } from "../redux/slices/resourcesSlice";
import { clearAssignments } from "../redux/slices/assignmentsSlice";
import { clearSubmissions } from "../redux/slices/submissionsSlice";

// Hook to track user authentication state
export const useAuthState = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsLoggedIn(!!user);
      if (user) {
        console.log("Auth: User logged in:", user.email);
      } else {
        console.log("Auth: User logged out.");
      }
    });

    return () => unsubscribe();
  }, []);

  return isLoggedIn;
};

// Hook to get the current user
export const useCurrentUser = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser({
        uid: currentUser.uid,
        email: currentUser.email,
        created: new Date(currentUser.metadata.creationTime).toLocaleDateString(),
        lastSignedIn: new Date(currentUser.metadata.lastSignInTime).toLocaleDateString(),
        emailVerified: currentUser.emailVerified,
        displayName: currentUser.displayName,
      });
    }
  }, []);

  return user;
};

// Hook to fetch and update user role in redux store 
export const useAuthRole = () => {

  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setTimeout(() => {
        dispatch(fetchRole(user.uid)); // Fetch role on login
        console.log("User Role Fetched for :", user.email);
      }, 500);
      } else {
        console.log("User Role and Redux Data Cleared");
        dispatch(clearRole());
        dispatch(clearCourses());
        dispatch(clearModules());
        dispatch(clearResources());
        dispatch(clearAssignments());
        dispatch(clearSubmissions());
      }
    });

    return () => unsubscribe(); // Cleanup
  }, [dispatch]);
};

export const useAuthDetails = () => {
  const { role, subRole, permissions, mediaPermissions,  loading, error } = useSelector((state) => state.role);
  return { role, subRole, permissions,mediaPermissions, loading, error };
};

export const useCheckMainRole = () => {
  const { role, loading, error } = useAuthDetails();

  if (loading) return { status: "loading", role: null };
  if (error || !role) return { status: "error", role: null };

  return { status: "success", role };
};
