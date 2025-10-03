import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ImageBackground,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("⚠️ Error", "Please fill all fields");
      return;
    }

    try {
      const q = query(
        collection(db, "users"),
        where("email", "==", email),
        where("password", "==", password)
      );
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        const docSnap = querySnapshot.docs[0];
        const userData = { id: docSnap.id, ...docSnap.data() };

        // ✅ Save user with ID
        await AsyncStorage.setItem("currentUser", JSON.stringify(userData));
        router.replace("/home");
      } else {
        Alert.alert("Login Failed", "Invalid credentials ❌");
      }
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert("Error", "Failed to login");
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/bg-gaming-study.png")} // 🎮📚 same neon+study background
      style={styles.bg}
    >
      <View style={styles.overlay} />
      <View style={styles.container}>
        <Text style={styles.title}>🎯 Log In to StudyQuest</Text>
        <Text style={styles.subtitle}>Enter your credentials to continue 🚀</Text>

        <TextInput
          style={styles.input}
          placeholder="📧 Email"
          placeholderTextColor="#ccc"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="🔑 Password"
          placeholderTextColor="#ccc"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} activeOpacity={0.9}>
          <Text style={styles.loginText}>⚡ Log In</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10, 15, 35, 0.85)", // dark overlay
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 10,
    color: "#00f7ff", // neon blue
    textShadowColor: "#0ff",
    textShadowRadius: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#ffd700", // gold
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "#555",
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
    color: "#fff",
  },
  loginBtn: {
    backgroundColor: "#ff007f", // neon pink
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#00f7ff",
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 6,
  },
  loginText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },
});
