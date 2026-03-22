import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  doc,
  query,
  where,
  limit,
  startAfter,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebaseConfig.js";
import { FirebaseError } from "firebase/app";

// Firestore Database functions built with Firebase documentation as a foundation: https://firebase.google.com/docs
// Unified error handling for Firestore operations idea by ChatGPT.

// Error Handler
const handleFirestoreError = (error, operation, resource) => {
  const isFirebaseError = error?.code && error instanceof FirebaseError;
  const errorMessage = isFirebaseError
    ? error.message
    : error?.toString() || "Unknown error";
  const message = `Error ${operation} ${resource}: ${errorMessage}`;
  console.log(message);
  console.error("Firestore Error:", error);
  throw new Error(message);
};

// Centralized Firestore Core Functions
const firestoreCore = {
  // Add a document to a collection
  add: async (collectionName, data) => {
    if (!collectionName || !data)
      throw new Error(
        "Collection name and data are required to add a document."
      );
    try {
      const colReference = collection(db, collectionName);
      const docReference = await addDoc(colReference, data);
      return docReference.id;
    } catch (error) {
      handleFirestoreError(error, "adding", collectionName);
    }
  },

  // Add a document with a custom ID
  addWithCustomId: async (collectionName, customId, data) => {
    if (!collectionName || !customId || !data) {
      throw new Error(
        "Collection name, custom ID, and data are required to add a document."
      );
    }
    try {
      const docReference = doc(db, collectionName, customId);
      await setDoc(docReference, data);
      return docReference.id;
    } catch (error) {
      handleFirestoreError(error, "adding with custom ID", collectionName);
    }
  },

  // Add a document to a subcollection
  addToSubcollection: async (parentPath, subcollectionName, data) => {
    if (!parentPath || !subcollectionName || !data)
      throw new Error(
        "The Parent path, subcollection name, and data are required."
      );

    try {
      const subcollectionReference = collection(
        db,
        `${parentPath}/${subcollectionName}`
      );
      const docReference = await addDoc(subcollectionReference, data);
      return docReference.id;
    } catch (error) {
      handleFirestoreError(
        error,
        "adding to subcollection",
        `${parentPath}/${subcollectionName}`
      );
    }
  },

  // Get all documents in a collection
  getAll: async (collectionName) => {
    if (!collectionName) throw new Error("Collection name is required.");
    try {
      const colReference = collection(db, collectionName);
      const querySnapshot = await getDocs(colReference);
      return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      handleFirestoreError(error, "retrieving", collectionName);
    }
  },

  // Get a document by ID
  getById: async (collectionName, docId) => {
    if (!docId || !collectionName)
      throw new Error(
        "Document ID & collection name is required to fetch a document."
      );
    try {
      const docReference = doc(db, collectionName, docId);
      const documentSnapshot = await getDoc(docReference);
      if (documentSnapshot.exists()) {
        return { id: documentSnapshot.id, ...documentSnapshot.data() };
      }
      throw new Error(
        `Document with the ID ${docId} does not exist in ${collectionName}`
      );
    } catch (error) {
      handleFirestoreError(
        error,
        "retrieving document",
        `${collectionName}/${docId}`
      );
    }
  },

  // Get all documents in a subcollection
  getSubcollection: async (parentPath, subcollectionName) => {
    if (!parentPath || !subcollectionName)
      throw new Error("The Parent path and subcollection name are required.");
    try {
      const subCollectionReference = collection(db, `${parentPath}/${subcollectionName}`);
      const querySnapshot = await getDocs(subCollectionReference);
      return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      handleFirestoreError(
        error,
        "retrieving subcollection",
        `${parentPath}/${subcollectionName}`
      );
    }
  },

  // Get a document from a subcollection by ID
  getSubcollectionById: async (parentPath, subcollectionName, docId) => {
    if (!parentPath || !subcollectionName || !docId)
      throw new Error(
        "The parent path, subcollection name, and document ID are required."
      );
    try {
      const docReference = doc(db, `${parentPath}/${subcollectionName}/${docId}`);
      const documentSnapshot = await getDoc(docReference);
      if (documentSnapshot.exists()) {
        return { id: documentSnapshot.id, ...documentSnapshot.data() };
      }
      throw new Error(
        `Document with ID ${docId} not found in ${parentPath}/${subcollectionName}`
      );
    } catch (error) {
      handleFirestoreError(
        error,
        "retrieving subcollection document",
        `${parentPath}/${subcollectionName}/${docId}`
      );
    }
  },

  // Update a document in a collection
  update: async (collectionName, docId, data) => {
    if (!collectionName || !docId || !data)
      throw new Error(
        "Collection name, document ID, and data are required to update a document."
      );
    try {
      const docReference = doc(db, collectionName, docId);
      await updateDoc(docReference, data);
    } catch (error) {
      handleFirestoreError(error, "updating", `${collectionName}/${docId}`);
    }
  },

  // Update a document in a subcollection
  updateSubcollection: async (parentPath, subcollectionName, docId, data) => {
    if (!parentPath || !subcollectionName || !docId || !data)
      throw new Error(
        "The parent path, subcollection name, document ID, and data are required."
      );
    try {
      const docReference = doc(db, `${parentPath}/${subcollectionName}/${docId}`);
      await updateDoc(docReference, data);
    } catch (error) {
      handleFirestoreError(
        error,
        "updating subcollection document",
        `${parentPath}/${subcollectionName}/${docId}`
      );
    }
  },

  // Delete a document from a collection
  delete: async (collectionName, docId) => {
    if (!collectionName || !docId)
      throw new Error(
        "Collection name and document ID are required to delete a document."
      );
    try {
      const docReference = doc(db, collectionName, docId);
      await deleteDoc(docReference);
    } catch (error) {
      handleFirestoreError(error, "deleting", `${collectionName}/${docId}`);
    }
  },

  // Delete a document from a subcollection
  deleteSubcollection: async (parentPath, subcollectionName, docId) => {
    if (!parentPath || !subcollectionName || !docId)
      throw new Error(
        "Parent path, subcollection name, and document ID are required."
      );
    try {
      const docReference = doc(db, `${parentPath}/${subcollectionName}/${docId}`);
      await deleteDoc(docReference);
    } catch (error) {
      handleFirestoreError(
        error,
        "deleting subcollection document",
        `${parentPath}/${subcollectionName}/${docId}`
      );
    }
  },

  // Get documents by a specific field and value
  getByField: async (collectionName, fieldName, value) => {
    if (!collectionName || !fieldName || value === undefined) {
      throw new Error(
        "Collection name, field name, and value are required to get a field."
      );
    }
    try {
      const colReference = collection(db, collectionName);
      const queryField = query(colReference, where(fieldName, "==", value));
      const querySnapshot = await getDocs(queryField);
      return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      handleFirestoreError(
        error,
        `retrieving documents by ${fieldName}`,
        collectionName
      );
    }
  },
};

export default firestoreCore;
