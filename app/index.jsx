// File: app/index.jsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
} from "react-native";
import { useRouter } from "expo-router";

export default function LandingPage() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../assets/images/bg-gaming-study.png")} // 🎮📚 neon gaming + study background
      style={styles.bg}
    >
      <View style={styles.overlay} />
      <SafeAreaView style={styles.safe}>
        <View style={styles.inner}>
          {/* App Name */}
          <Text style={styles.title}>🎮 StudyQuest 📚</Text>
          <Text style={styles.subtitle}>
            Level up your learning like a true gamer 🚀
          </Text>

          {/* Auth Buttons */}
          <View style={styles.authButtonsContainer}>
            <TouchableOpacity
              style={[styles.button, styles.signUpButton]}
              onPress={() => router.push("/signup")}
              activeOpacity={0.9}
            >
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.loginButton]}
              onPress={() => router.push("/login")}
              activeOpacity={0.9}
            >
              <Text style={styles.buttonText}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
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
    backgroundColor: "rgba(10, 15, 35, 0.85)", // dark neon overlay
  },
  safe: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  inner: {
    alignItems: "center",
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: "900",
    color: "#00f7ff", // neon blue
    marginBottom: 12,
    textAlign: "center",
    textShadowColor: "#0ff",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 18,
    color: "#ffd700", // gold
    textAlign: "center",
    marginBottom: 40,
    fontStyle: "italic",
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,
    marginVertical: 10,
    alignItems: "center",
    width: 240,
    shadowColor: "#00f7ff",
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 6,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 18,
  },
  authButtonsContainer: {
    marginTop: 15,
    width: "100%",
    alignItems: "center",
  },
  signUpButton: {
    backgroundColor: "#ff007f", // neon pink
  },
  loginButton: {
    backgroundColor: "#6a5acd", // purple
  },
});
