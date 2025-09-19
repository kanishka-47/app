import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Authcontext } from "../context/Authcontext";

export default function RegisterScreen({ navigation }) {
  const { setIsAuthenticated, setUser } = useContext(Authcontext);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {
    if (!username || !email || !password || !confirmPassword) {
      return Alert.alert("Validation Error", "All fields are required.");
    }

    if (password !== confirmPassword) {
      return Alert.alert("Validation Error", "Passwords do not match.");
    }

    try {
      const res = await fetch("http://10.0.2.2:5000/user/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, confirmPassword }),
      });

      const data = await res.json();
      console.log("Register response:", data);

      if (data.success && data.user && data.token) {
        // Update context
        setUser(data.user);
        setIsAuthenticated(true);

        // Save to AsyncStorage
        await AsyncStorage.setItem("user", JSON.stringify(data.user));
        await AsyncStorage.setItem("token", data.token);

        Alert.alert("Success", "Registration successful!");
        navigation.replace("Home"); // Navigate directly to Home after registration
      } else {
        Alert.alert("Registration Failed", data.message || "Try again");
      }
    } catch (err) {
      console.error("Register Error:", err);
      Alert.alert("Error", "Something went wrong");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>P2PChat</Text>

      <View style={styles.formContainer}>
        <Text style={styles.title}>Register</Text>

        <Text style={styles.label}>User Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter username"
          placeholderTextColor="#aaa"
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter email"
          placeholderTextColor="#aaa"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter password"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Text style={styles.label}>Confirm Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Confirm password"
          placeholderTextColor="#aaa"
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.loginText}>
            Already Registered? <Text style={styles.loginLink}>Login</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A1720",
    padding: 20,
    justifyContent: "center",
  },
  header: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  formContainer: {
    backgroundColor: "#362A47",
    borderRadius: 20,
    padding: 20,
  },
  title: {
    color: "white",
    fontSize: 22,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },
  label: {
    color: "white",
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#6E6681",
    color: "white",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
    alignItems: "center",
  },
  buttonText: {
    fontWeight: "bold",
    fontSize: 16,
    color: "white",
  },
  loginText: {
    color: "white",
    marginTop: 20,
    textAlign: "center",
  },
  loginLink: {
    color: "#4da6ff",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});
