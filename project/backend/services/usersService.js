import firestoreCore from "../firebase/firestoreCore";

const COLLECTION_NAME = "users";

// This function is used to get all users from the database
export const getAllUsers = async () => {
    try {
        const users = await firestoreCore.getAll(COLLECTION_NAME);
        console.log("Successfully fetched all users");
        return users;
    } catch (error) {
        console.error("Error getting all users:", error);
        throw error;
    }
};

// This function is used to get a user by their ID
export const getUserById = async (userId) => {
    if (!userId) {
        throw new Error("User ID is required");
    }
    try {
        const user = await firestoreCore.getById(COLLECTION_NAME, userId);
        console.log(`Successfully fetched user by ID ${userId}`);
        return user;
    } catch (error) {
        console.error(`Error getting user by ID ${userId}:`, error);
        throw error;
    }
};

// This function is used to add a new user to the database
export const addUser = async (userData, customId) => {
    if (!userData) {
        throw new Error("User data is required");
    }
    try {
        const user = await firestoreCore.addWithCustomId(COLLECTION_NAME, customId, userData);
        console.log("Successfully added user");
        return user;
    } catch (error) {
        console.error("Error adding user:", error);
        throw error;
    }
};

// This function is used to update a user in the database
export const updateUser = async (userId, userData) => {
    if (!userId || !userData) {
        throw new Error("User ID and data are required");
    }
    try {
        const user = await firestoreCore.update(COLLECTION_NAME, userId, userData);
        console.log(`Successfully updated user ${userId}`);
        return user;
    } catch (error) {
        console.error(`Error updating user ${userId}:`, error);
        throw error;
    }
};

// This function is used to delete a user from the database
export const deleteUser = async (userId) => {
    if (!userId) {
        throw new Error("User ID is required");
    }
    try {
        await firestoreCore.delete(COLLECTION_NAME, userId);
        console.log(`Successfully deleted user ${userId}`);
    } catch (error) {
        console.error(`Error deleting user ${userId}:`, error);
        throw error;
    }
};

export const getUserByEmail = async (email) => {
  if (!email) {
    throw new Error("Email is required");
  }

  try {
    const users = await firestoreCore.getByField(COLLECTION_NAME, "email", email); 
    if (users.length === 0) {
      console.warn(`No user found with the email: ${email}`);
      return null;
    }
    console.log(`Successfully fetched user by email ${email}`);
    return users[0]; 
  } catch (error) {
    console.error(`Error getting user by email ${email}:`, error);
    throw error; 
  }
};

// This function is used to get users by their role
export const getUserByRole = async (role) => {
    if (!role) {
        throw new Error("Role is required");
    }
    try {
        const users = await getAllUsers();
        const filteredUsers = users.filter(user => user.role === role);
        console.log(`Successfully fetched users by role ${role}`);
        return filteredUsers;
    } catch (error) {
        console.error(`Error getting users by role ${role}:`, error);
        throw error;
    }
};
        

    
