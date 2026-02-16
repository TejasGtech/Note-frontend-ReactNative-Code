import React, { useEffect, useState } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import RegsiterPage from "../app/pages/RegisterPage";
import LoginPage from "../app/pages/LoginPage";
import HomePage from "../app/pages/HomePage";
import Update from "../app/pages/Update";
import AsyncStorage from "@react-native-async-storage/async-storage";

const index = () => {
  const [token, setToken] = useState(false);
  const Stack = createNativeStackNavigator();

  const toekn = async () => {
    const token = await AsyncStorage.getItem("token");
    if (!token) {
      setToken(false);
    } else {
      setToken(true);
    }
  };
  useEffect(() => {
    toekn();
  }, []);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: "none" }}>
      {!token ? (
        <>
          <Stack.Screen name="Login">
            {(props) => <LoginPage {...props} setToken={setToken} />}
          </Stack.Screen>
          <Stack.Screen name="Register" component={RegsiterPage} />
        </>
      ) : (
        <>
          <Stack.Screen name="Home">
            {(props) => <HomePage {...props} setToken={setToken} />}
          </Stack.Screen>
          <Stack.Screen name="update" component={Update} />
        </>
      )}
    </Stack.Navigator>
  );
};

export default index;
