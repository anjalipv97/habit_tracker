import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function ApiScreen() {
  const [quote, setQuote] = useState("Your daily quote will appear here.");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchQuote = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://dummyjson.com/quotes/random");

      if (!response.ok) {
        throw new Error("Could not fetch quote");
      }

      const data = await response.json();
      setQuote(data.quote);
      setAuthor(data.author);
    } catch (err) {
      setError("Unable to load quote. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daily Inspiration ✨</Text>

      <View style={styles.card}>
        <Text style={styles.quote}>"{quote}"</Text>
        {author !== "" && <Text style={styles.author}>— {author}</Text>}
      </View>

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <Pressable style={styles.button} onPress={fetchQuote}>
        <Text style={styles.buttonText}>
          {loading ? "Loading..." : "Refresh Quote"}
        </Text>
      </Pressable>

      <Text style={styles.source}>Source: DummyJSON Quotes API</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F5FC",
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#333333",
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#E2D5F5",
    padding: 25,
    borderRadius: 18,
    minHeight: 180,
    justifyContent: "center",
    marginBottom: 25,
  },
  quote: {
    fontSize: 19,
    color: "#333333",
    textAlign: "center",
    lineHeight: 30,
  },
  author: {
    fontSize: 15,
    color: "#666666",
    textAlign: "right",
    marginTop: 20,
  },
  button: {
    backgroundColor: "#8B5CF6",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  source: {
    textAlign: "center",
    color: "#999999",
    marginTop: 20,
  },
  error: {
    color: "#EF4444",
    marginBottom: 15,
    textAlign: "center",
  },
});
