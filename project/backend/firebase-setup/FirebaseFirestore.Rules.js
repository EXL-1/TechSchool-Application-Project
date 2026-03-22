// Firebase Firestore Rules

// Firebase rules built with Firebase documentation as a foundation: https://firebase.google.com/docs

/*

service firebase.storage {
  match /b/{bucket}/o {
    // Match all submission files
    match /submissions/{assignmentId}/{fileName} {
      // Students can only write to their own submissions
      allow write: if request.auth != null && fileName.startsWith(request.auth.uid + "_");

      // Staff can read all submissions
      allow read: if request.auth != null && resource(data.role == "staff");
    }

    // General rule for authenticated users
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
  */