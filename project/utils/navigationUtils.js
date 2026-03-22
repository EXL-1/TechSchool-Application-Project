import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import { colors } from "../styles/colors";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

// Function to get screen options for the bottom tab navigator
export const getScreenOptions = (iconMapping) => ({ route }) => ({
    tabBarIcon: ({ color, size }) => (
        <MaterialIcons
            name={iconMapping[route.name]}
            size={size}
            color={color}
        />
    ),
    tabBarActiveTintColor: "tomato",
    tabBarInactiveTintColor: colors.gray,
    tabBarStyle: {
        backgroundColor: colors.white,
        borderTopWidth: 0,
    },
});

// Function to get a stack screen
export const getStackScreen = (name, component, title, parameters = {},
    unmountOnBlur = false) => (
    <Stack.Screen
        name={name}
        component={component}
        options={{ title: title, unmountOnBlur}} 
        initialParams={params}
    />
);