const permissionsMap = {
    student: {
      actions: {
        canViewCourses: true,
        canSubmitAssignments: true,
        canViewGrades: true,
        canAccessResources: true,
      },
    },
    staff: {
      lecturer: {
        actions: {
          canManageResources: true,
          canManageAssignments: true,
          canManageModules: false,
          canManageUsers: false,
          canReportAssignments: false,
          canAccessAllCourses: false,
          canManageCourses: false,
        },
      },
      academicmisconduct: {
        actions: {
          canManageResources: true,
          canManageAssignments: true,
          canManageModules: false,
          canManageUsers: false,
          canReportAssignments: true,
          canAccessAllCourses: true,
          canManageCourses: false,
        },
      },
      hr: {
        actions: {
          canManageResources: true,
          canManageAssignments: true,
          canManageModules: true,
          canManageUsers: true,
          canReportAssignments: true,
          canAccessAllCourses: true,
          canManageCourses: true,
        },
      },
      admin: {
        actions: {
          canManageResources: true,
          canManageAssignments: true,
          canManageModules: true,
          canManageUsers: true,
          canReportAssignments: true,
          canAccessAllCourses: true,
          canManageCourses: true,
        },
      },
    },
  };
  
  export default permissionsMap;