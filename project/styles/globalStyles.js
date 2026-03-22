import { StyleSheet, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "./colors";

// Global styles and style functions
export const withSafeArea = (Component) => {
  return (props) => (
    <SafeAreaView style={globalStyles.safeArea}>
      <Component {...props} />
    </SafeAreaView>
  );
};

export const globalStyles = StyleSheet.create({
  // Layout Containers
  safeArea: {
    flex: 1,
    backgroundColor: colors.secondary,
  },

  relativeContainer: {
    flex: 1,
    position: "relative",
  },

  centeredContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: colors.secondary,
  },

  listContainer: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: colors.secondary,
  },

  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.2)",
  },

  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  itemContainer: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000", 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  modalContent: {
    backgroundColor: colors.white,
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },

  columnContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
  },

  centerAligned: {
    justifyContent: "center",
    alignItems: "center",
  },

  // text Styles
  textHeader: {
    color: colors.white,
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  textTitle: {
    fontSize: 18,
    color: colors.black,
    fontWeight: "bold",
  },

  textSubTitle: {
    fontSize: 14,
    color: colors.black,
    fontWeight: "bold",
  },

  textDescription: {
    fontSize: 14,
    color: colors.black,
  },

  textDefault: {
    color: colors.white,
    fontSize: 16,
    lineHeight: 22,
  },

  textError: {
    color: colors.error,
    fontSize: 16,
    textAlign: "center",
  },

  textButton: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "bold",
  },

  centeredText: {
    color: colors.black,
    textAlign: "center",
    marginVertical: 5,
    flexWrap: "wrap",
  },

  // Input Fields
  inputField: {
    backgroundColor: colors.white,
    marginVertical: 10,
    fontSize: 16,
    borderRadius: 4,
    elevation: 3,
  },

  multilineInput: {
      textAlignVertical: "top", 
      height: 100, 
      paddingVertical: Platform.OS === "android" ? 0 : 8, 
    },

  // Buttons
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: 8,
  },

  buttonPrimaryText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },

  floatingActionButtonIOS: {
    position: "absolute",
    right: 25,
    bottom: 0,
    elevation: 4,
  },

  floatingActionButtonAndroid: {
    position: "absolute",
    margin: 25,
    right: 0,
    bottom: 0,
  },
  
  buttonRow: {
    width: "100%",
    justifyContent: "space-between",
    marginTop: 10,
  },

  buttonCircular: {
    backgroundColor: colors.primary,
    borderRadius: 25,
    marginVertical: 10,
  },

  buttonReturn: {
    backgroundColor: colors.error,
  },

  buttonSuccess: {
    backgroundColor: colors.success,
  },

  buttonStyle: {
    flex: 1,
    marginHorizontal: 10,
  },

  buttonWideStyle: {
    marginTop: 10,
    alignSelf: "center",
    width: "100%",
  },

  // Width Utilities
  fullWidth: {
    width: "100%",
  },

  wide: {
    width: "90%",
  },

  mediumWide: {
    width: "80%",
  },

  compact: {
    width: "75%",
  },

  tight: {
    width: "60%",
  },

  halfWidth: {
    width: "50%",
  },

  // Spacing Utilities

  spacingArea: {
    margin: 20,
  },

  spacingVertical: {
    marginVertical: 20,
  },

  spacingHorizontal: {
    marginHorizontal: 20,
  },

  spacingTop: {
    marginTop: 20,
  },

  spacingBottom: {
    marginBottom: 20,
  },

  paddingVertical: {
    paddingVertical: 10,
  },

  paddingHorizontal: {
    paddingHorizontal: 10,
  },

  // custom 

  image: {
    width: 200,
    height: 200,
    marginVertical: 10,
    borderRadius: 10,
  },

  deadline: {
    fontSize: 14,
    color: colors.error,
    fontWeight: "bold",
    marginTop: 5,
  },

  subTitleLarger: {
    fontSize: 18,    
    marginBottom: 10,
  },
});

