import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function SettingsScreen() {
  const router = useRouter();

  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("English");
  const [reminder, setReminder] = useState(true);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>← Back to Menu</Text>
      </Pressable>

      <Text style={styles.title}>Settings</Text>

      <View style={styles.settingRow}>
        <Text style={styles.settingText}>🌙 Dark Mode</Text>
        <Pressable onPress={() => setDarkMode(!darkMode)}>
          <Text style={styles.value}>{darkMode ? "ON" : "OFF"} ›</Text>
        </Pressable>
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingText}>🌐 Language</Text>
        <Pressable
          onPress={() =>
            setLanguage(language === "English" ? "Malayalam" : "English")
          }
        >
          <Text style={styles.value}>{language} ›</Text>
        </Pressable>
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingText}>⏰ Daily Reminder</Text>
        <Pressable onPress={() => setReminder(!reminder)}>
          <Text style={styles.value}>{reminder ? "ON" : "OFF"} ›</Text>
        </Pressable>
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingText}>🔒 Privacy</Text>
        <Text style={styles.value}>›</Text>
      </View>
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
    fontSize: 28,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 25,
  },
  settingRow: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 14,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  settingText: {
    fontSize: 16,
    color: "#333333",
  },
  value: {
    fontSize: 14,
    color: "#8B5CF6",
    fontWeight: "bold",
  },
});
