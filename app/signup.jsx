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
import { collection, addDoc } from "firebase/firestore";

export default function Signup() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password) {
      Alert.alert("⚠️ Missing Info", "Please fill all fields to start your quest!");
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "users"), {
        name,
        email,
        password,
      });

      const newUser = { id: docRef.id, name, email, password };
      await AsyncStorage.setItem("currentUser", JSON.stringify(newUser));

      Alert.alert("🎉 Success", "Your adventure begins now!");
      router.replace("/login");
    } catch (error) {
      console.error("Signup error:", error);
      Alert.alert("❌ Error", "Failed to create account. Try again.");
    }
  };

  return (
    <ImageBackground
      source={require("../assets/images/bg-gaming-study.png")} // 🎨 Add a cool gaming+study bg image
      style={styles.bg}
    >
      <View style={styles.overlay} />

      <View style={styles.container}>
        <Text style={styles.title}>🎮 GameStudy Signup 📚</Text>
        <Text style={styles.subtitle}>Level up your knowledge</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter your Name"
          placeholderTextColor="#b0c4de"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your Email"
          placeholderTextColor="#b0c4de"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Enter your Password"
          secureTextEntry
          placeholderTextColor="#b0c4de"
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.signupBtn} onPress={handleSignup}>
          <Text style={styles.signupText}>⚡ Create Account</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 10,
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10, 15, 35, 0.75)", // dark overlay for readability
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    color: "#00f7ff", // neon blue
    textShadowColor: "#0ff",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    color: "#ffd700", // gold (study vibe)
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "#6a5acd", // study violet
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
    color: "#fff",
    fontFamily: "monospace", // gives slight game feel
  },
  signupBtn: {
    backgroundColor: "#ff007f", // neon pink button
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#ff007f",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 5,
  },
  signupText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textShadowColor: "#222",
    textShadowRadius: 5,
  },
});
