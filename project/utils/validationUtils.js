import React from "react";
import { Alert } from "react-native";

// Regex patterns inspired by ChatGPT for validation logic

// checks if the email is valid
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

// checks if the meets the password requirements
export const isValidPassword = (password) => {
    const passwordRegex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    // Minimum 8 characters, at least one letter, one number, and one special character
    return passwordRegex.test(password);
  };

// checks if the username is valid
export const isValidUsername = (username) => {
    return username.trim().length >= 3;
  };

// checks if multiple fields are valid
export const areFieldsValid = (fields, message) => {
  for (const field of fields) {
    if (!field.value || field.value.trim().length === 0) {
      Alert.alert("Validation Error", `${message}`);
      return false;
    }
  }
  return true;
}

// checks if the field is empty
export const isNotEmpty = (value) => {
    return value.trim().length > 0;
  };

// checks if the password matches the confirm password
export const isPasswordMatch = (password, confirmPassword) => {
    return password === confirmPassword;
  };

// checks email and password validation.
export const validateEmailAndPassword = (email, password) => {
  if (!email || !password) {
        return { valid: false, message: "Please input an email and a password." };
    }
  if (!isValidEmail(email)) {
        return { valid: false, message: "Invalid email format." };
    }
  if (!isValidPassword(password)) {
        return { valid: false, message: "Password must be at least 8 characters long and include at least one letter and one number." };
    }
    return { valid: true, message: null }; 
};

// checks if the fields are empty
export const validateEmptyFields = (fields) => { 
  for (const field of fields) {
    if (!isNotEmpty(field.value)) {
      return { valid: false, message: `${field.label} cannot be empty.` };
    }
    if (field.value.trim().length < 5) {
      return { valid: false, message: `${field.label} must be at least 5 characters long.` };
    }
  }
  return { valid: true, message: null };
}