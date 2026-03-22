// Firebase Realtime Database Rules

// Firebase rules built with Firebase documentation as a foundation: https://firebase.google.com/docs

/*
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Users Collection: Users can only read/write their own profile
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
      
      // staff can read/write user profiles
      allow read, write: if isStaff();
    }

    // Courses Collection
    match /courses/{courseId} {
      // Allow read access to both students and staff
      allow read: if isStudentOrStaff();
      
      // Only staff can write (create/update/delete) courses
      allow write: if isStaff();

      // Modules Subcollection
      match /modules/{moduleId} {
        // Allow read access to both students and staff
        allow read: if isStudentOrStaff();
        
        // Only staff can write (create/update/delete) modules
        allow write: if isStaff();

        // Assignments Subcollection
        match /assignments/{assignmentId} {
          allow read: if isStudentOrStaff();  // Read access for both
          allow write: if isStaff();         // Only staff can write
        }

        // Resources Subcollection
        match /resources/{resourceId} {
          allow read: if isStudentOrStaff();  // Read access for both
          allow write: if isStaff();         // Only staff can write
        }
      }
    }

    // Submissions Collection 
    match /submissions/{submissionId} {
      // Both students and staff can read submissions
      allow read: if isStudentOrStaff();

      // Both students and staff create/write submissions
      allow write: if isStudentOrStaff();
    }

    // Utility Functions
    function isStudentOrStaff() {
      let role = get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role;
      return role == "student" || role == "staff";
    }

    function isStaff() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "staff";
    }

    function isStudent() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "student";
    }
  }
}
}

*/