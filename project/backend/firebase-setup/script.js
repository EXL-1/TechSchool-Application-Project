import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  updateDoc,
  deleteDoc,
  arrayUnion,
} from "firebase/firestore";

// To Run this execute this script in the terminal with the following command: node --env-file=.env project/backend/firebase-setup/script.js
// Make sure Firebase rules are set to allow this operation. Public rules if required.
// Used to add initial data to the Firestore database.

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID_IOS,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Add a new document to a collection with a custom ID
export const addDocumentWithCustomId = async (
  collectionName,
  data,
  customId
) => {
  if (!customId) throw new Error("Custom ID is required for this operation.");

  try {
    const documentRef = doc(db, collectionName, customId);
    await setDoc(documentRef, data);
    console.log(`Document added with custom ID: ${customId}`);
    return documentRef.id;
  } catch (error) {
    console.error("Error adding document:", error.message);
    throw error;
  }
};

// Add Users (Students and Staff)
const addAllData = async () => {
  const users = [
    // Students
    {
      email: "student1@techschool.com",
      password: process.env.STUDENT_1_PASSWORD,
      role: "student",
      name: "John Student",
    },
    {
      email: "student2@techschool.com",
      password: process.env.STUDENT_2_PASSWORD,
      role: "student",
      name: "Jane Doe",
    },

    // Lecturers
    {
      email: "lecturer@techschool.com",
      password: process.env.LECTURER_PASSWORD,
      role: "staff",
      subRole: "Lecturer",
      name: "Dr. Lecturer",
    },
    {
      email: "assistant_lecturer@techschool.com",
      password: process.env.ASSISTANT_PASSWORD,
      role: "staff",
      subRole: "Lecturer",
      name: "Assistant Lecturer",
    },

    // HR Staff
    {
      email: "hr@techschool.com",
      password: process.env.HR_PASSWORD,
      role: "staff",
      subRole: "HR",
      name: "HR Specialist",
    },

    // Academic Misconduct Staff
    {
      email: "academic_misconduct@techschool.com",
      password: process.env.MISCONDUCT_PASSWORD,
      role: "staff",
      subRole: "AcademicMisconduct",
      name: "Academic Specialist",
    },

    // Admin
    {
      email: "admin@techschool.com",
      password: process.env.ADMIN_PASSWORD,
      role: "staff",
      subRole: "Admin",
      name: "Admin User",
    },
  ];

  // Create Users
  for (const user of users) {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        user.email,
        user.password
      );
      const firebaseUser = userCredential.user;

      await updateProfile(firebaseUser, { displayName: user.name });

      const userData = {
        uid: firebaseUser.uid,
        email: user.email,
        role: user.role,
        subRole: user.subRole || null,
        name: user.name,
        createdAt: new Date().toISOString(),
      };

      await addDocumentWithCustomId("users", userData, firebaseUser.uid);
      console.log(`User "${user.name}" added successfully.`);
    } catch (error) {
      console.error(`Error creating user ${user.email}:`, error.message);
      continue;
    }
  }
};

(async () => {
  try {
    console.log("Adding all data...");
    await addAllData();
    console.log("All data added successfully.");
  } catch (error) {
    console.error("Error executing script:", error.message);
  }
})();
