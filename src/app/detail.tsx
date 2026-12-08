import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function DetailScreen() {
  const router = useRouter();
  const { habit } = useLocalSearchParams<{ habit: string }>();

  const [completed, setCompleted] = useState(false);
  const [notes, setNotes] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedData = await AsyncStorage.getItem("habittData");
        if (savedData) {
          const data = JSON.parse(savedData);
          setCompleted((data.completed || []).includes(habit));
        }
      } catch (error) {
        console.log("Error loading completion:", error);
      } finally {
        setLoaded(true);
      }
    };

    loadData();
  }, [habit]);

  const toggleCompleted = async () => {
    try {
      const savedData = await AsyncStorage.getItem("habittData");
      const data = savedData ? JSON.parse(savedData) : {};
      const completedHabits: string[] = data.completed || [];

      const updated = completed
        ? completedHabits.filter((item) => item !== habit)
        : [...completedHabits.filter((item) => item !== habit), habit];

      await AsyncStorage.setItem(
        "habittData",
        JSON.stringify({
          ...data,
          completed: updated,
        }),
      );

      setCompleted(!completed);
    } catch (error) {
      console.log("Error saving completion:", error);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.replace("/")}>
        <Text style={styles.back}>← Back to Home</Text>
      </Pressable>

      <Text style={styles.title}>Habit Details</Text>
      <Text style={styles.habit}>{habit}</Text>

      <View style={styles.card}>
        <Text style={styles.heading}>Daily Goal</Text>
        <Text style={styles.description}>
          Stay consistent and complete your daily habit.
        </Text>

        <Pressable
          style={[styles.completeButton, completed && styles.completedButton]}
          onPress={toggleCompleted}
          disabled={!loaded}
        >
          <Text style={styles.buttonText}>
            {completed ? "✓ Completed" : "Mark as Completed"}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.heading}>My Notes</Text>
      <TextInput
        style={styles.input}
        placeholder="Write your notes here..."
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <Text style={styles.heading}>Reminder</Text>
      <Text style={styles.reminder}>⏰ 08:00 AM</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FC",
    padding: 24,
    paddingTop: 55,
  },
  back: {
    color: "#8B5CF6",
    fontSize: 16,
    marginBottom: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 20,
  },
  habit: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#8B5CF6",
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#E2D5F5",
    padding: 20,
    borderRadius: 16,
    marginBottom: 25,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: "#666666",
    marginBottom: 20,
  },
  completeButton: {
    backgroundColor: "#8B5CF6",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  completedButton: {
    backgroundColor: "#16A34A",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
  input: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 15,
    height: 100,
    textAlignVertical: "top",
    marginBottom: 25,
  },
  reminder: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    color: "#333333",
  },
});
