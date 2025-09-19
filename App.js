import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import RegisterScreen from "./src/component/register";
import LoginScreen from "./src/component/login";
import HomeScreen from "./src/component/homescreen";
import { Authprovider, Authcontext } from "./src/context/Authcontext";
import Profile from "./src/component/Profile";
import { Text } from "react-native/types_generated/index";
const Stack = createNativeStackNavigator();

const StackNavigator = () => {
  const { isAuthenticate } = useContext(Authcontext);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Always declare all screens */}
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} 
      />
      <Stack.Screen name="Home" component={HomeScreen}
      options={{title: "Home", headerShown: true }}  />
     <Stack.Screen 
  name="Profile" 
  component={Profile} 
  options={{title: "My Profile", headerShown: true }} 
/>

    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <Authprovider>
      <NavigationContainer>
        <StackNavigator />
      </NavigationContainer>
    </Authprovider>
  );
}
