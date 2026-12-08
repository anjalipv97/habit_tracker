import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function SettingsMenuScreen() {
  const router = useRouter();

  const menuItems = [
    { title: "Settings", icon: "⚙️", path: "/settings" },
    { title: "Favorites", icon: "♡", path: "/" },
    { title: "Notifications", icon: "🔔", path: "/notifications" },
    { title: "Daily Inspiration", icon: "✨", path: "/api" },
    { title: "Profile", icon: "👤", path: "/" },
  ];

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.replace("/")}>
        <Text style={styles.back}>← Back to Home</Text>
      </Pressable>

      <Text style={styles.title}>Menu</Text>

      {menuItems.map((item) => (
        <Pressable
          key={item.title}
          style={styles.menuItem}
          onPress={() => router.push(item.path as any)}
        >
          <Text style={styles.icon}>{item.icon}</Text>
          <Text style={styles.menuText}>{item.title}</Text>
          <Text style={styles.arrow}>›</Text>
        </Pressable>
      ))}

      <Pressable style={styles.logout} onPress={() => router.replace("/")}>
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>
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
  menuItem: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 14,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    fontSize: 22,
    width: 45,
  },
  menuText: {
    flex: 1,
    fontSize: 17,
    color: "#333333",
    fontWeight: "500",
  },
  arrow: {
    fontSize: 26,
    color: "#999999",
  },
  logout: {
    backgroundColor: "#FEE2E2",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  logoutText: {
    color: "#EF4444",
    fontSize: 16,
    fontWeight: "bold",
  },
});
