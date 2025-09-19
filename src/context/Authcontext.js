import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const Authcontext = createContext();

export const Authprovider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState({});
  const [token, setToken] = useState(null); // store token

  // Load user & token on app start
  useEffect(() => {
    const loadAuth = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        const storedToken = await AsyncStorage.getItem("token");

        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser));
          setToken(storedToken);
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.log("AsyncStorage error:", err);
      }
    };

    loadAuth();
  }, []);

  return (
    <Authcontext.Provider value={{ isAuthenticated, setIsAuthenticated, user, setUser, token, setToken }}>
      {children}
    </Authcontext.Provider>
  );
};
