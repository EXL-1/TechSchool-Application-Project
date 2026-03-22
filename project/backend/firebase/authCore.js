import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    updateProfile,
    deleteUser,
  } from "firebase/auth";
  import { auth } from "./firebaseConfig";
  // Firebase Authentication functions built with Firebase documentation as a foundation: https://firebase.google.com/docs

  // Sign in a user
  export const signInUser = async (email, password) => {
    try {
      const userInfo = await signInWithEmailAndPassword(auth, email, password);
      return userInfo.user;
    } catch (error) {
      console.error("Error signing in:", error.message);
      throw error;
    }
  };
  
  // Sign up a user
  export const signUpUser = async (email, password, username) => {
    try {
      const userInfo = await createUserWithEmailAndPassword(auth, email, password);
      const user = userInfo.user;
        
      await updateProfile(user, { displayName: username });
      console.log("User signed up with the Display Name:", user.displayName);

      return user;
    } catch (error) {
      console.error("Error signing up:", error.message);
      throw error;
    }
  };
  
  // Sign out the current user
  export const signOutUser = async () => {
    try {
      await signOut(auth);
      console.log("User signed out.");
    } catch (error) {
      console.error("Error signing out:", error.message);
      throw error;
    }
  };
  
  // Delete authenticated user
  export const deleteAuthUser = async () => {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error("No signed in user.");
  
      await deleteUser(user);
      console.log("User deleted successfully!");
      return { success: true, message: "User deleted successfully!" };
    } catch (error) {
      console.error("Error deleting user:", error.message);
      if (error.code === "auth/requires-recent-login") {
        return { success: false, message: "Session expired. Please Reauthenticate to delete your account." };
      }
      return { success: false, message: error.message || "An unexpected error occurred!" };
    }
  };