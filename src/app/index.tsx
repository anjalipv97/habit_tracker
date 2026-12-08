import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  const [completed, setCompleted] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("Home");

  const habits = [
    "Drink 8 glasses of water",
    "Read 20 minutes",
    "Exercise 30 minutes",
    "Sleep 8 hours",
  ];

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        try {
          const savedData = await AsyncStorage.getItem("habittData");

          if (savedData) {
            const data = JSON.parse(savedData);
            setCompleted(data.completed || []);
            setFavorites(data.favorites || []);
          }
        } catch (error) {
          console.log("Error loading data:", error);
        }
      };

      loadData();
    }, []),
  );

  const toggleFavorite = async (habit: string) => {
    const updated = favorites.includes(habit)
      ? favorites.filter((item) => item !== habit)
      : [...favorites, habit];

    setFavorites(updated);

    try {
      const savedData = await AsyncStorage.getItem("habittData");
      const data = savedData ? JSON.parse(savedData) : {};

      await AsyncStorage.setItem(
        "habittData",
        JSON.stringify({ ...data, favorites: updated }),
      );
    } catch (error) {
      console.log("Error saving favorite:", error);
    }
  };

  const visibleHabits =
    activeTab === "Favorites"
      ? habits.filter((habit) => favorites.includes(habit))
      : habits;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={styles.logo}>H</Text>
          <Text style={styles.appName}>Habitt</Text>
        </View>

        <Pressable onPress={() => router.push("/settings-menu")}>
          <Text style={{ fontSize: 26, color: "#8B5CF6" }}>☰</Text>
        </Pressable>
      </View>
      <ScrollView style={styles.content}>
        {activeTab === "Profile" ? (
          <View>
            <Text style={styles.sectionTitle}>My Profile</Text>
            <Text style={styles.subtitle}>Welcome to your profile!</Text>
          </View>
        ) : (
          <>
            <Text style={styles.greeting}>
              {activeTab === "Home" ? "Hello! 👋" : "My Favorites"}
            </Text>

            <Text style={styles.subtitle}>
              {activeTab === "Home"
                ? "Let's build good habits today."
                : "Your favorite daily habits."}
            </Text>

            {activeTab === "Home" && (
              <View style={styles.progressCard}>
                <Text style={styles.cardTitle}>Today's Progress</Text>
                <Text style={styles.progress}>
                  {completed.length} of 4 habits completed
                </Text>
              </View>
            )}

            <Text style={styles.sectionTitle}>
              {activeTab === "Home" ? "My Daily Habits" : "Saved Habits"}
            </Text>

            {visibleHabits.map((habit) => {
              const isDone = completed.includes(habit);
              const isFavorite = favorites.includes(habit);

              return (
                <View style={styles.habitCard} key={habit}>
                  <Pressable
                    style={styles.habitName}
                    onPress={() =>
                      router.push({
                        pathname: "/detail",
                        params: { habit },
                      })
                    }
                  >
                    <Text style={styles.habitText}>{habit}</Text>
                    {activeTab === "Home" && (
                      <Text style={styles.check}>{isDone ? "✓" : "○"}</Text>
                    )}
                  </Pressable>

                  <Pressable onPress={() => toggleFavorite(habit)}>
                    <Text style={styles.star}>{isFavorite ? "★" : "☆"}</Text>
                  </Pressable>
                </View>
              );
            })}

            {activeTab === "Favorites" && visibleHabits.length === 0 && (
              <Text style={styles.subtitle}>
                No favorite habits yet. Tap ☆ on Home to add one.
              </Text>
            )}
          </>
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        {["Home", "Favorites", "Profile"].map((tab) => (
          <Pressable
            key={tab}
            style={styles.navItem}
            onPress={() => setActiveTab(tab)}
          >
            <Text
              style={[
                styles.navText,
                activeTab === tab && styles.activeNavText,
              ]}
            >
              {tab === "Home" ? "⌂" : tab === "Favorites" ? "♡" : "◉"}
            </Text>
            <Text
              style={[
                styles.navLabel,
                activeTab === tab && styles.activeNavText,
              ]}
            >
              {tab}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FC",
    paddingHorizontal: 24,
    paddingTop: 50,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  logo: {
    backgroundColor: "#8B5CF6",
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    padding: 10,
    borderRadius: 12,
    marginRight: 10,
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333333",
  },
  content: {
    flex: 1,
  },
  greeting: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333333",
  },
  subtitle: {
    fontSize: 15,
    color: "#666666",
    marginTop: 6,
    marginBottom: 20,
  },
  progressCard: {
    backgroundColor: "#E2D5F5",
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
  },
  progress: {
    fontSize: 14,
    color: "#666666",
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 15,
  },
  habitCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  habitName: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  habitText: {
    fontSize: 15,
    color: "#333333",
    flex: 1,
  },
  check: {
    fontSize: 24,
    color: "#8B5CF6",
    marginHorizontal: 12,
  },
  star: {
    fontSize: 24,
    color: "#8B5CF6",
    marginLeft: 12,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "white",
    borderRadius: 16,
    paddingVertical: 12,
    marginTop: 12,
    marginBottom: 10,
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 24,
    color: "#999999",
  },
  navLabel: {
    fontSize: 12,
    color: "#999999",
    marginTop: 4,
  },
  activeNavText: {
    color: "#8B5CF6",
    fontWeight: "bold",
  },
});
