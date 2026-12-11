import { Link } from "expo-router";
import { useState } from "react";

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

export default function SignUpScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  // Check email format
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Check passwords match
  const passwordsMatch = password === repeatPassword;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.screen}>
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {/* Title and input fields */}
          <Text style={styles.title}>Sign Up</Text>

          <View style={styles.inputContainer}>
            {/* Email */}
            <TextInput
              style={styles.input}
              placeholder="e-mail"
              placeholderTextColor="#888888"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={email}
              onChangeText={setEmail}
            />

            {email.length > 0 && !emailIsValid && (
              <Text style={styles.error}>
                Please enter a valid email address.
              </Text>
            )}

            {/* Password */}
            <TextInput
              style={styles.input}
              placeholder="password"
              placeholderTextColor="#888888"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {/* Repeat Password */}
            <TextInput
              style={styles.input}
              placeholder="repeat password"
              placeholderTextColor="#888888"
              secureTextEntry
              value={repeatPassword}
              onChangeText={setRepeatPassword}
            />

            {repeatPassword.length > 0 && !passwordsMatch && (
              <Text style={styles.error}>Passwords do not match.</Text>
            )}
          </View>

          {/* Bottom Section */}
          <View style={styles.bottomSection}>
            {/* Sign Up Button*/}
            <TouchableOpacity
              style={{ width: "100%" }}
              activeOpacity={0.7}
              onPress={() => console.log("Sign Up Pressed")}
            >
              <LinearGradient
                colors={["#16db8f", "#12C4B6"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Sign up</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Networking Task Example*/}
            <Link href="./networking" style={{ marginTop: 20 }}>
              Open Networking Example
            </Link>

            {/* User License Agreement */}
            <Text style={styles.license}>Read User License Agreement</Text>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

// CSS styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#079e3e",
  },

  screen: {
    flex: 1,
    margin: 10,
    marginTop: 32,
    marginBottom: 4,
    backgroundColor: "#F8F9FC",
    borderRadius: 40,
    overflow: "hidden",
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: 45,
    paddingTop: 55,
    paddingBottom: 35,
    justifyContent: "space-between",
  },

  title: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#079e3e",
    textAlign: "center",
    marginBottom: 65,
  },

  inputContainer: {
    gap: 22,
  },

  input: {
    height: 55,
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    paddingHorizontal: 25,
    fontSize: 15,
    color: "#333333",

    elevation: 5,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.08,
    shadowRadius: 7,
  },

  error: {
    color: "#D94343",
    fontSize: 12,
    marginTop: -15,
    marginLeft: 12,
  },

  bottomSection: {
    alignItems: "center",
    marginTop: 80,
  },

  button: {
    width: "100%",
    height: 50,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",

    elevation: 6,

    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "500",
  },

  license: {
    color: "#079D96",
    fontSize: 12,
    fontWeight: "500",
    marginTop: 22,
    textAlign: "center",
  },

  networkingLink: {
    color: "#079D96",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 18,
    textDecorationLine: "underline",
  },
});
