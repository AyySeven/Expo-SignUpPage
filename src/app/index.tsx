import { useRouter } from "expo-router";
import { useState } from "react";

import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { buttonGradient, styles } from "../styles/signup.styles";

export default function SignUpScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  // Check email format
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const passwordIsValid = password.length >= 6;

  const passwordsMatch = password === repeatPassword;

  const canSignUp =
    emailIsValid &&
    passwordIsValid &&
    passwordsMatch &&
    repeatPassword.length > 0;

  const handleSignUp = () => {
    if (!canSignUp) return;

    router.replace("./home");
  };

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

            {password.length > 0 && !passwordIsValid && (
              <Text style={styles.error}>
                Password must contain at least 6 characters.
              </Text>
            )}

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
              style={{ width: "100%", opacity: canSignUp ? 1 : 0.5 }}
              activeOpacity={0.7}
              disabled={!canSignUp}
              onPress={handleSignUp}
            >
              <LinearGradient
                colors={buttonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Sign up</Text>
              </LinearGradient>
            </TouchableOpacity>

            <Text style={styles.license}>Read User License Agreement</Text>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}
