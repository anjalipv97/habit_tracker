import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      window.alert("Login Error: Please enter your email and password.");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      window.alert("Login Error: Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      window.alert("Login Error: Password must be at least 6 characters.");
      return;
    }

    window.alert("Success: Login successful!");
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
        placeholderTextColor="#222222"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#222222"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </Pressable>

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
    color: "#111111",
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
    color: "#111111",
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
    borderRadius: 0,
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
  registerText: {
    textAlign: "center",
    color: "#666666",
    fontSize: 11,
    fontWeight: "bold",
    marginTop: 28,
  },
  link: {
    color: "#8B5CF6",
    fontWeight: "bold",
  },
});
