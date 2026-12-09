import * as Notifications from "expo-notifications";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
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
        "🔔 Test Notification\n\nHabitt Reminder 🌟\nTime to work on your daily habits!",
      );
      return;
    }

    try {
      const permission = await Notifications.requestPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          "Please allow notifications to receive reminders.",
        );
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

      Alert.alert(
        "Notification Scheduled",
        "Your test notification will arrive shortly!",
      );
    } catch (error) {
      Alert.alert("Error", "Unable to schedule the notification.");
    }
  };

  const ToggleRow = ({
    title,
    value,
    onPress,
  }: {
    title: string;
    value: boolean;
    onPress: () => void;
  }) => (
    <View style={styles.row}>
      <Text style={styles.rowTitle}>{title}</Text>
      <Pressable onPress={onPress}>
        <Text style={value ? styles.on : styles.off}>
          {value ? "ON" : "OFF"}
        </Text>
      </Pressable>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹ Back</Text>
        </Pressable>
        <Text style={styles.heading}>Notifications</Text>
      </View>

      <View style={styles.card}>
        <ToggleRow
          title="Enable Notifications"
          value={enabled}
          onPress={() => setEnabled(!enabled)}
        />

        <ToggleRow
          title="Daily Reminder"
          value={dailyReminder}
          onPress={() => setDailyReminder(!dailyReminder)}
        />

        <View style={styles.row}>
          <Text style={styles.rowTitle}>Reminder Time</Text>
          <Text style={styles.time}>08:00 AM</Text>
        </View>

        <ToggleRow
          title="Habit Alerts"
          value={habitAlerts}
          onPress={() => setHabitAlerts(!habitAlerts)}
        />
      </View>

      <Pressable style={styles.button} onPress={sendTestNotification}>
        <Text style={styles.buttonText}>Send Test Notification</Text>
      </Pressable>

      <Text style={styles.note}>Stay on track with your daily habits!</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F7FC",
    padding: 20,
  },
  header: {
    marginTop: 30,
    marginBottom: 25,
  },
  back: {
    color: "#8B5CF6",
    fontSize: 16,
    marginBottom: 15,
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#333333",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 18,
    marginTop: 10,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#EEEEEE",
  },
  rowTitle: {
    fontSize: 15,
    color: "#333333",
  },
  on: {
    color: "#16A34A",
    fontWeight: "bold",
  },
  off: {
    color: "#999999",
    fontWeight: "bold",
  },
  time: {
    color: "#8B5CF6",
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#8B5CF6",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "bold",
  },
  note: {
    textAlign: "center",
    color: "#777777",
    marginTop: 20,
    marginBottom: 40,
  },
});
