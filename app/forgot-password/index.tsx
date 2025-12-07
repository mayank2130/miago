import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { GradientBackground } from "@/components/gradient-background";
import { AppColors } from "@/constants/theme";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");

  const handleResetPress = () => {
    // Here you would usually send the request to your backend.
    // For now, we just navigate to the confirmation screen.
    router.push("/forgot-password/confirmation");
  };

  return (
    <GradientBackground>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <View style={styles.content}>
            {/* Custom Back Button */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="chevron-back" size={24} color="#fff" />
              <Text style={styles.backButtonText}>back</Text>
            </TouchableOpacity>

            {/* Title */}
            <Text style={styles.title}>What's your email?</Text>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={20}
                color="#888"
                style={styles.inputIcon}
              />
              <TextInput
                placeholder="Email"
                placeholderTextColor="#666"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            {/* Reset Password Button */}
            <TouchableOpacity style={styles.button} onPress={handleResetPress}>
              <LinearGradient
                colors={["#8A6FE8", "#6A4BC8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientButton}
              >
                <Text style={styles.buttonText}>Reset password</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Support Link */}
            <View style={styles.supportContainer}>
              <Text style={styles.supportText}>Still need help? </Text>
              <TouchableOpacity>
                {/* You can use Linking.openURL('mailto:support@miago.com') here */}
                <Text style={styles.supportLink}>support@miago.com</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.background.primary },
  safeArea: { flex: 1, paddingTop: 75 },
  content: { flex: 1, padding: 24 },
  backButton: { flexDirection: "row", alignItems: "center", marginBottom: 30 },
  backButtonText: { color: "#fff", fontSize: 16, marginLeft: 8 },
  title: { fontSize: 24, fontWeight: "bold", color: "#fff", marginBottom: 30 },
  // Reused styles from Sign In for consistency
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: AppColors.input.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.input.border,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 30,
  },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, color: "#fff", fontSize: 16 },
  button: { borderRadius: 16, overflow: "hidden", marginBottom: 30 },
  gradientButton: {
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  supportContainer: {
    flexDirection: "row",
    justifyContent: "center",
    paddingVertical: 20,
  },
  supportText: { color: "#aaa", fontSize: 14 },
  supportLink: { color: "#8A6FE8", fontSize: 14, fontWeight: "600" },
});
