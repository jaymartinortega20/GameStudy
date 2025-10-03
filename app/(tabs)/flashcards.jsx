// File: app/flashcards-crud.jsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { db } from "../../firebaseConfig"; // ✅ firebase config

const FlashcardsCRUD = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [answer, setAnswer] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [quizMode, setQuizMode] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);

  // Fetch flashcards
  const fetchFlashcards = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "flashcards"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setFlashcards(data);
    } catch (error) {
      console.error("Error fetching flashcards:", error);
    }
  };

  useEffect(() => {
    fetchFlashcards();
  }, []);

  // Add / Update
  const saveFlashcard = async () => {
    if (!question || !answer || options.some((opt) => !opt)) {
      Alert.alert("Error", "Please fill all fields (question + 4 options + answer).");
      return;
    }

    try {
      if (editingId) {
        const cardRef = doc(db, "flashcards", editingId);
        await updateDoc(cardRef, { question, options, answer });
        setEditingId(null);
      } else {
        await addDoc(collection(db, "flashcards"), { question, options, answer });
      }
      setQuestion("");
      setOptions(["", "", "", ""]);
      setAnswer("");
      fetchFlashcards();
    } catch (error) {
      console.error("Error saving flashcard:", error);
    }
  };

  // Delete
  const removeFlashcard = async (id) => {
    try {
      await deleteDoc(doc(db, "flashcards", id));
      fetchFlashcards();
    } catch (error) {
      console.error("Error deleting flashcard:", error);
    }
  };

  // Edit
  const startEditing = (item) => {
    setQuestion(item.question);
    setOptions(item.options);
    setAnswer(item.answer);
    setEditingId(item.id);
  };

  // Handle Quiz Answer
  const handleAnswer = (option) => {
    setSelected(option);
    const current = flashcards[index];
    if (option === current.answer) {
      setScore(score + 1);
    }
    setTimeout(() => {
      if (index + 1 < flashcards.length) {
        setIndex(index + 1);
        setSelected(null);
      } else {
        Alert.alert(
          "Game Over 🎉",
          `Your Score: ${score + (option === current.answer ? 1 : 0)}/${flashcards.length}`
        );
        setQuizMode(false);
        setIndex(0);
        setScore(0);
        setSelected(null);
      }
    }, 800);
  };

  // -------------------- QUIZ MODE --------------------
  if (quizMode && flashcards.length > 0) {
    const current = flashcards[index];
    const optionsShuffled = [...current.options].sort(() => 0.5 - Math.random());

    return (
      <View style={styles.container}>
        <Text style={styles.title}>🔥 Quiz Mode</Text>
        <Text style={styles.score}>Score: {score}</Text>

        <View style={styles.quizCard}>
          <Text style={styles.qText}>{current.question}</Text>
          {optionsShuffled.map((option, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.optionBtn,
                selected === option &&
                  (option === current.answer ? styles.correct : styles.wrong),
              ]}
              onPress={() => handleAnswer(option)}
              disabled={!!selected}
            >
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.exitBtn}
          onPress={() => {
            setQuizMode(false);
            setIndex(0);
            setScore(0);
          }}
        >
          <Text style={styles.exitText}>Exit Quiz</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // -------------------- CRUD MODE --------------------
  return (
    <View style={styles.container}>
      <Link href="/home" asChild>
        <TouchableOpacity style={styles.backBtn}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
          <Text style={styles.backText}>Home</Text>
        </TouchableOpacity>
      </Link>

      <Text style={styles.title}>📚 Flashcards</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter Question"
        value={question}
        onChangeText={setQuestion}
      />

      {options.map((opt, i) => (
        <TextInput
          key={i}
          style={styles.input}
          placeholder={`Option ${i + 1}`}
          value={opt}
          onChangeText={(text) => {
            const newOptions = [...options];
            newOptions[i] = text;
            setOptions(newOptions);
          }}
        />
      ))}

      <TextInput
        style={styles.input}
        placeholder="Enter Correct Answer (must match one option)"
        value={answer}
        onChangeText={setAnswer}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={saveFlashcard}>
        <Text style={styles.saveText}>
          {editingId ? "Update Card" : "Add Card"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.quizBtn}
        onPress={() => {
          if (flashcards.length < 1) {
            Alert.alert("No flashcards yet!", "Please add some first.");
            return;
          }
          setQuizMode(true);
        }}
      >
        <Text style={styles.quizText}>Start Quiz</Text>
      </TouchableOpacity>

      <FlatList
        data={flashcards}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.qText}>Q: {item.question}</Text>
            {item.options.map((opt, i) => (
              <Text key={i} style={styles.aText}>
                • {opt}
              </Text>
            ))}
            <Text style={[styles.aText, { color: "#22c55e" }]}>
              ✅ Answer: {item.answer}
            </Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => startEditing(item)}>
                <Ionicons name="create" size={22} color="#0ea5e9" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => removeFlashcard(item.id)}>
                <Ionicons name="trash" size={22} color="#ef4444" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
};

// -------------------- STYLES --------------------
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#0f172a" },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1e293b",
    padding: 8,
    borderRadius: 8,
    marginBottom: 20,
  },
  backText: { color: "#fff", fontSize: 16, marginLeft: 6 },
  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#38bdf8",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  saveBtn: {
    backgroundColor: "#38bdf8",
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },
  saveText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  quizBtn: {
    backgroundColor: "#22c55e",
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },
  quizText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
  card: {
    backgroundColor: "#1e293b",
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  qText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  aText: { color: "#38bdf8", fontSize: 14, marginTop: 6 },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
    gap: 15,
  },
  quizCard: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 16,
    marginVertical: 20,
  },
  optionBtn: {
    backgroundColor: "#f1f5f9",
    padding: 14,
    borderRadius: 12,
    marginVertical: 6,
  },
  optionText: { fontSize: 16, fontWeight: "600", textAlign: "center" },
  correct: { backgroundColor: "#22c55e" },
  wrong: { backgroundColor: "#ef4444" },
  score: {
    fontSize: 18,
    fontWeight: "700",
    color: "#38bdf8",
    textAlign: "center",
  },
  exitBtn: {
    backgroundColor: "#ef4444",
    padding: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  exitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
  },
});

export default FlashcardsCRUD;
