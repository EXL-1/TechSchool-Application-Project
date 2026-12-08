# TechSchool Application

TechSchool is a mobile educational platform built for managing courses, modules, assignments, and resources. Includes role-based access control for Students, Staff, HR, Admin, and Academic Misconduct.

## Features

- **Role-Based Access Control**: Tailored experiences and dynamic navigation menus based on user roles (Student, Staff, Admin, HR, Academic Misconduct).
- **Authentication**: Secure single sign-in functionality.
- **Dynamic Dashboards**: Personalized dashboards for all users showing relevant information and quick actions.
- **Courses & Modules**: 
  - Students can view enrolled courses and modules.
  - Staff (with appropriate permissions like Admin & HR) can perform CRUD operations on courses and modules.
- **Assignments & Submissions**:
  - Staff can create, read, update, and delete assignments, as well as review student submissions.
  - Students can view assignment details, upload their work, and check submission statuses.
- **Resources Management**:
  - Staff can upload and manage media/resources.
  - Students can view and download learning materials.
- **Settings**: Users can view their account details and manage their profile.

## Tech Stack

- **Frontend**: React Native, Expo
- **Navigation**: React Navigation (Stack, Bottom Tabs, Material Top Tabs)
- **State Management**: Redux Toolkit & React-Redux
- **UI Components**: React Native Paper, React Native Dropdown Picker, Expo Vector Icons
- **Backend as a Service (BaaS)**: Firebase (Authentication, Firestore Database, Firebase Storage)
- **Local Storage**: AsyncStorage

## Database Schema (Firebase Firestore)

The application uses Firestore for structured data storage, with the following core collections and subcollections:

- **`Users` Collection**: Stores user profiles (`name`, `email`, `role`, `subRole`, `createdAt`).
- **`Courses` Collection**: Stores course information (`courseName`, `courseLeader`, `courseDescription`, `staff`, `students`).
  - **`Modules` Subcollection**: Modules mapping to specific courses.
    - **`Assignments` Subcollection**: Assignments belonging to a module.
    - **`Resources` Subcollection**: Storage links and metadata for module lesson materials.
- **`Submissions` Collection**: Root collection tracking student assignment submissions, linking `userId`, `courseId`, `moduleId`, and `assignmentId` to the uploaded `fileURL` and submission notes.

## Firebase Storage Structure

- **`Resources/`**: Contains lesson materials and media files uploaded by staff.
- **`Submissions/`**: Organized by `assignmentId/fileName`, storing the actual student submitted files.

## Project Structure

```
├── .github/
│   └── dependabot.yml  # Weekly automated dependency updates (npm)
├── project/
│   ├── backend/        # Firebase configuration and backend services
│   ├── components/     # Reusable UI components
│   ├── navigation/     # React Navigation setup and route configurations
│   ├── permissions/    # Role-based access control logic
│   ├── redux/          # Redux Toolkit slices and store configuration
│   ├── screens/        # Main application screens (Dashboards, Courses, etc.)
│   ├── styles/         # Global styles and theme definitions
│   └── utils/          # Helper functions and utilities
├── index.js            # App entry point (registers App.js)
├── App.js              # Root application component
├── app.json            # Expo configuration file
└── package.json        # Project dependencies and scripts
```

## Getting Started

```bash
npm install
npm start          # Expo dev server
npm run android    # Run on Android
npm run ios        # Run on iOS
npm run web        # Run in browser (requires react-dom, react-native-web, @expo/metro-runtime)
```

Automated weekly dependency updates are configured in `.github/dependabot.yml`.
