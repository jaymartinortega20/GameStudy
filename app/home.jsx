import React, { useEffect, useState, useCallback } from "react";
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  Image, 
  ImageBackground 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Link, useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Home = () => {
  const [photo, setPhoto] = useState(null);

  const loadProfilePhoto = async () => {
    try {
      const storedUser = await AsyncStorage.getItem("currentUser");
      const user = storedUser ? JSON.parse(storedUser) : null;
      if (user?.profilePic) {
        setPhoto(user.profilePic);
      } else {
        setPhoto(null);
      }
    } catch (error) {
      console.error("Error loading profile photo:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProfilePhoto();
    }, [])
  );

  return (
    <ImageBackground
      source={require("../assets/images/bg-gaming-study.png")} // 🎮📚 neon+study themed background
      style={styles.bg}
    >
      <View style={styles.overlay} />

      <View style={styles.headerWrapper}>
        <View style={styles.headerTop}>
          <Ionicons name="book-outline" size={40} color="#00f7ff" />

          <Link href="/profile" asChild>
            <TouchableOpacity style={styles.profileWrapper}>
              {photo ? (
                <Image source={{ uri: photo }} style={styles.profileImage} />
              ) : (
                <Ionicons name="person-circle-outline" size={40} color="#fff" />
              )}
            </TouchableOpacity>
          </Link>
        </View>

        <Text style={styles.header}>🎮 StudyQuest Hub 📚</Text>
        <Text style={styles.subtitle}>Level up your health & learning</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.cardContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          <NavCard href="/study-quest" label="Study Quest" icon="time-outline" />
          <NavCard href="/flashcards" label="Flashcards" icon="book-outline" />
          <NavCard href="/quests" label="Daily Quests" icon="trophy-outline" />
          <NavCard href="/gamingshop" label="Gaming Shop" icon="cart-outline" />

        </View>
      </ScrollView>
    </ImageBackground>
  );
};

const NavCard = ({ href, label, icon }) => (
  <Link href={href} asChild>
    <TouchableOpacity style={styles.card} activeOpacity={0.9}>
      <Ionicons name={icon} size={32} color="#00f7ff" />
      <Text style={styles.cardText}>{label}</Text>
    </TouchableOpacity>
  </Link>
);

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(10, 15, 35, 0.8)", // dark overlay for glow contrast
  },
  headerWrapper: {
    paddingVertical: 50,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  profileWrapper: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 2,
    borderColor: "#00f7ff",
    overflow: "hidden",
    backgroundColor: "#222",
    justifyContent: "center",
    alignItems: "center",
  },
  profileImage: { width: "100%", height: "100%", resizeMode: "cover" },
  header: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    color: "#00f7ff",
    textShadowColor: "#0ff",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    marginTop: 15,
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    marginTop: 4,
    color: "#ffd700", // gold (study vibe)
  },
  cardContainer: {
    paddingHorizontal: 20,
    paddingBottom: 60,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "rgba(255,255,255,0.08)",
    width: "47%",
    height: 140,
    borderRadius: 20,
    marginBottom: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#6a5acd", // study purple outline
    shadowColor: "#00f7ff",
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 5,
  },
  cardText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    textAlign: "center",
    fontFamily: "monospace", // subtle game feel
  },
});

export default Home;
