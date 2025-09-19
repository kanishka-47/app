import React, { useEffect, useState, useContext } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Authcontext } from "../context/Authcontext";

export default function Profile({ navigation }) {
  const { user, setUser, setIsAuthenticated } = useContext(Authcontext); // Corrected names
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        if (!token) {
          Alert.alert("Error", "User not authenticated");
          setLoading(false);
          return;
        }

        const res = await fetch("http://10.0.2.2:5000/user/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();

        if (data.success) {
          setProfile(data.user);
        } else {
          Alert.alert("Error", data.message || "Failed to fetch profile");
        }
      } catch (err) {
        console.error("Fetch Profile Error:", err);
        Alert.alert("Error", "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        await fetch("http://10.0.2.2:5000/user/logout", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      }

      await AsyncStorage.removeItem("user");
      await AsyncStorage.removeItem("token");

      setUser({}); // Corrected
      setIsAuthenticated(false); // Corrected

      navigation.replace("Login");
    } catch (err) {
      console.error("Logout Error:", err);
      Alert.alert("Error", "Failed to logout");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Profile not found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Username:</Text>
        <Text style={styles.value}>{profile.username}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{profile.email}</Text>

        <Text style={styles.label}>User ID:</Text>
        <Text style={styles.value}>{profile._id}</Text>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1A1720", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "white", marginBottom: 20, textAlign: "center" },
  card: { backgroundColor: "#362A47", borderRadius: 10, padding: 20 },
  label: { color: "#ccc", fontSize: 14, marginTop: 10 },
  value: { color: "white", fontSize: 18, fontWeight: "600", marginTop: 2 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { color: "white", marginTop: 10 },
  errorText: { color: "white", fontSize: 16 },
  logoutButton: {
    marginTop: 30,
    backgroundColor: "#FF3B30",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  logoutText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
