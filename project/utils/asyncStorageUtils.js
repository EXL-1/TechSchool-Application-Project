// This file contains utility functions for working with AsyncStorage in React Native.
import AsyncStorage from "@react-native-async-storage/async-storage";

// fetches data from AsyncStorage
export const getStoredData = async (key) => {
    try {
      const data = await AsyncStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error(`Error fetching data for key ${key}:`, error);
      return null;
    }
  };
  
// stores data in AsyncStorage
export const storeData = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error saving data for key ${key}:`, error);
    }
  };
  
// removes data from AsyncStorage
export const removeData = async (key) => {
    try {
      await AsyncStorage.removeItem(key);
      console.log(`Successfully removed key: ${key}`);
    } catch (error) {
      console.error(`Error removing key "${key}":`, error);
      throw error;
    }
  };