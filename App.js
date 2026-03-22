import React from "react";
import AppNavigator from "./project/navigation/AppNavigator";
import { Provider } from "react-redux";
import store from "./project/redux/store";

const App = () => {

  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
};

export default App;
