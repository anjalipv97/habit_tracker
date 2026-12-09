import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setError("");
    window.alert("Login successful!");
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <View style={styles.logo}>
        <Text style={styles.logoText}>H</Text>
      </View>

      <View style={styles.welcome}>
        <Text style={styles.welcomeTitle}>Welcome Back!</Text>
        <Text style={styles.subtitle}>Login to your account</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={email}
        onChangeText={(value) => {
          setEmail(value);
          setError("");
        }}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={(value) => {
          setPassword(value);
          setError("");
        }}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </Pressable>

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      <Text style={styles.registerText}>
        Don't have an account?{" "}
        <Text style={styles.link} onPress={() => router.push("/signup")}>
          Register
        </Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 20,
  },
  logo: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "#A477E8",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  welcome: {
    alignItems: "center",
    marginBottom: 25,
  },
  welcomeTitle: {
    fontSize: 19,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 11,
    color: "#555555",
  },
  input: {
    height: 45,
    backgroundColor: "#D9D9D9",
    paddingHorizontal: 12,
    marginBottom: 22,
    fontSize: 14,
  },
  button: {
    height: 40,
    backgroundColor: "#A477E8",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 15,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
  error: {
    color: "#EF4444",
    fontSize: 13,
    textAlign: "center",
    marginTop: 15,
  },
  registerText: {
    textAlign: "center",
    color: "#666666",
    fontSize: 11,
    marginTop: 28,
  },
  link: {
    color: "#8B5CF6",
    fontWeight: "bold",
  },
});
