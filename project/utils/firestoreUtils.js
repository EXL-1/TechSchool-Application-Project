import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState, useMemo, useEffect } from "react";
import { Alert } from "react-native";
import { useDispatch } from "react-redux";

// Live Refreshing (useRefreshData) idea and fixed by ChatGPT.

// A hook to allow data data to be refreshed
export const useRefreshData = (fetchAction, parameters, dependencies = []) => {
  const dispatch = useDispatch();

  // Ensure that the parameters are stable
  const stableParameters = useMemo(
    () => (parameters ? JSON.stringify(parameters) : null),
    [parameters]
  );

  if (!stableParameters) {
    console.warn("Just a notice, No parameters were provided. Data fetching will be skipped for Data Refreshing.");
  }

  // Fetch data on screen focus (including initial mount)
  useFocusEffect(
    useCallback(() => {
      if (fetchAction && stableParameters) {
        const parsedParameters = JSON.parse(stableParameters);
        console.log("Focus fetch triggered with:", parsedParameters);
        dispatch(fetchAction(parsedParameters));
      }
    }, [dispatch, fetchAction, stableParameters, ...dependencies])
  );
};
  
// A function to handle quitting with delete and go back option
  export const handleQuitWithDelete = ({
    selectedItem,
    selectedItemName,
    dispatchAction,
    navigation,
    mode,
    item = "Item",
  }) => {
    if (mode === "edit" && selectedItem) {
      Alert.alert(
        `Delete ${item}`,
        `Are you sure you want to delete "${selectedItemName || "this item"}"?`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Delete",
            onPress: async () => {
              try {
                await dispatchAction();
                Alert.alert("Success", `${item} deleted successfully!`);
                navigation();
              } catch (error) {
                console.error("Delete Error:", error);
                Alert.alert("Error", `Failed to delete ${item}.`);
              }
            },
          },
        ]
      );
    } else {
      navigation();
    }
  };

  // 
  export const handleFirebaseDispatchAction = async ({
    action, 
    data, 
    dispatch, 
    successMessage, 
    errorMessage,
    navigation, 
  }) => {
    try {
      await dispatch(action(data));
      Alert.alert("Success", successMessage);
      if (navigation) navigation(); 
    } catch (error) {
      console.error("Error:", error);
      Alert.alert("Error", errorMessage);
    }
  };
  