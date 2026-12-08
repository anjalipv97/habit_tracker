import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function NotificationsScreen() {
  const router = useRouter();

  const [enabled, setEnabled] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [habitAlerts, setHabitAlerts] = useState(false);

  const sendTestNotification = async () => {
    if (Platform.OS === "web") {
      window.alert(
        "Mobile device required. Test notifications need an Android or iPhone.",
      );
      return;
    }

    try {
      const permission = await Notifications.requestPermissionsAsync();

      if (!permission.granted) {
        alert("Please allow notification permission.");
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Habitt Reminder 🌟",
          body: "Time to work on your daily habits!",
        },
        trigger: {
          seconds: 5,
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        },
      });

      alert("Success! Your test notification is scheduled.");
    } catch (error) {
      alert("Unable to schedule notification. Please try again.");
    }
  };

  const Toggle = ({
    value,
    onPress,
  }: {
    value: boolean;
    onPress: () => void;
  }) => (
    <Pressable onPress={onPress}>
      <Text style={[styles.toggle, value ? styles.on : styles.off]}>
        {value ? "ON" : "OFF"}
      </Text>
    </Pressable>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹ Back</Text>
      </Pressable>

      <Text style={styles.title}>Notifications</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Enable Notifications</Text>
          <Toggle value={enabled} onPress={() => setEnabled(!enabled)} />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Daily Reminder</Text>
          <Toggle
            value={dailyReminder}
            onPress={() => setDailyReminder(!dailyReminder)}
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Reminder Time</Text>
          <Text style={styles.time}>08:00 AM</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Habit Alerts</Text>
          <Toggle
            value={habitAlerts}
            onPress={() => setHabitAlerts(!habitAlerts)}
          />
        </View>
      </View>

      <Pressable style={styles.button} onPress={sendTestNotification}>
        <Text style={styles.buttonText}>Send Test Notification</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F8F5FC",
    padding: 24,
    paddingTop: 50,
  },
  back: {
    fontSize: 17,
    color: "#8B5CF6",
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  label: {
    fontSize: 16,
    color: "#333333",
    fontWeight: "500",
  },
  toggle: {
    fontSize: 14,
    fontWeight: "bold",
  },
  on: {
    color: "#16A34A",
  },
  off: {
    color: "#999999",
  },
  time: {
    fontSize: 15,
    color: "#8B5CF6",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#8B5CF6",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 28,
    marginBottom: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
