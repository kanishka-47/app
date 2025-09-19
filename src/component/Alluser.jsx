import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from "react-native";

export default function AllUser() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://10.0.2.2:5000/user/alluser"); // 👈 update port if needed
        const data = await res.json();

        if (data.success) {
          setUsers(data.alluser);
        } else {
          console.log("Error:", data.message);
        }
      } catch (error) {
        console.error("Fetch Users Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={{ color: "white" }}>Loading users...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Registered Users</Text>
      <FlatList
        data={users}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text style={styles.username}>{item.username}</Text>
            <Text style={styles.email}>{item.email}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1A1720", padding: 20 },
  title: { color: "white", fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  userCard: {
    backgroundColor: "#362A47",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  username: { color: "white", fontSize: 18, fontWeight: "600" },
  email: { color: "#ccc", fontSize: 14 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#1A1720" },
});
