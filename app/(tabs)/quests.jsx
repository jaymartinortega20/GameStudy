// File: app/daily-quest.jsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ImageBackground,
  Alert,
} from "react-native";
import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import { useRouter, Stack } from "expo-router";

export default function DailyQuest() {
  const router = useRouter();

  const [quests, setQuests] = useState([
    { id: "1", title: "⚔️ Java Basics", description: "Answer 5 Java MCQs.", reward: 50, completed: false },
    { id: "2", title: "📚 Flashcard Training", description: "Review 10 flashcards.", reward: 30, completed: false },
    { id: "3", title: "📝 Coding Drill", description: "Write Hello World program.", reward: 40, completed: false },
    { id: "4", title: "🧠 Brain Challenge", description: "Solve 3 riddles.", reward: 25, completed: false },
    { id: "5", title: "🏆 Boss Quest", description: "Finish all quests today.", reward: 100, completed: false },
  ]);

  const [xp, setXp] = useState(0);
  const [gamingDays, setGamingDays] = useState(0);

  const toggleQuest = (id, reward) => {
    setQuests((prev) =>
      prev.map((q) => {
        if (q.id === id) {
          if (!q.completed) {
            setXp((prevXp) => prevXp + reward);
          } else {
            setXp((prevXp) => prevXp - reward);
          }
          return { ...q, completed: !q.completed };
        }
        return q;
      })
    );
  };

  const redeemReward = () => {
    if (xp >= 100) {
      setXp((prevXp) => prevXp - 100);
      setGamingDays((prev) => prev + 1);
      Alert.alert("🎉 Reward Redeemed!", "You earned +1 Gaming Time Day!");
    } else {
      Alert.alert("⚠️ Not Enough XP", "You need at least 100 XP to redeem.");
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/gaming-study.png")}
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay} />

      <Stack.Screen options={{ title: "Daily Quest" }} />

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.push("/home")}>
        <Ionicons name="arrow-back" size={22} color="#fff" />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      {/* Header */}
      <Text style={styles.header}>🎮📖 Daily Study Quests</Text>
      <Text style={styles.subHeader}>Earn XP & Redeem Gaming Time!</Text>

      {/* XP & Redeem Section */}
      <View style={styles.xpBox}>
        <Text style={styles.xpText}>⭐ XP: {xp}</Text>
        <Text style={styles.gamingDays}>🎁 Gaming Days: {gamingDays}</Text>
        <TouchableOpacity
          style={[styles.redeemBtn, xp < 100 && { backgroundColor: "#475569" }]}
          onPress={redeemReward}
          disabled={xp < 100}
        >
          <Text style={styles.redeemText}>Redeem 100 XP = 1 Day 🎮</Text>
        </TouchableOpacity>
      </View>

      {/* Quest List */}
      <FlatList
        data={quests}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, item.completed && styles.completedCard]}
            onPress={() => toggleQuest(item.id, item.reward)}
          >
            <View style={styles.cardHeader}>
              <MaterialIcons
                name={item.completed ? "check-circle" : "radio-button-unchecked"}
                size={24}
                color={item.completed ? "#22c55e" : "#94a3b8"}
              />
              <Text style={[styles.title, item.completed && styles.completedText]}>
                {item.title}
              </Text>
            </View>
            <Text style={styles.description}>{item.description}</Text>
            <Text style={styles.reward}>🏅 Reward: {item.reward} XP</Text>
          </TouchableOpacity>
        )}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width: "100%", height: "100%" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(30,41,59,0.8)",
    padding: 8,
    borderRadius: 8,
    margin: 20,
    width: 90,
  },
  backText: { color: "#fff", fontSize: 16, marginLeft: 6 },
  header: {
    fontSize: 28,
    fontWeight: "900",
    color: "#38bdf8",
    textAlign: "center",
    marginBottom: 6,
  },
  subHeader: {
    fontSize: 14,
    color: "#cbd5e1",
    textAlign: "center",
    marginBottom: 20,
  },
  xpBox: {
    backgroundColor: "rgba(30,41,59,0.9)",
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  xpText: { fontSize: 18, fontWeight: "700", color: "#facc15" },
  gamingDays: { fontSize: 16, color: "#a5f3fc", marginVertical: 6 },
  redeemBtn: {
    backgroundColor: "#0ea5e9",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginTop: 8,
  },
  redeemText: { color: "#fff", fontSize: 15, fontWeight: "600" },
  card: {
    backgroundColor: "rgba(30,41,59,0.9)",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    marginHorizontal: 20,
  },
  completedCard: { backgroundColor: "rgba(6,78,59,0.9)" },
  cardHeader: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  title: { fontSize: 18, fontWeight: "700", color: "#f8fafc", marginLeft: 8 },
  completedText: { textDecorationLine: "line-through", color: "#a7f3d0" },
  description: { fontSize: 14, color: "#cbd5e1", marginBottom: 6 },
  reward: { fontSize: 14, color: "#facc15", fontWeight: "600" },
});
