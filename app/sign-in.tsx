import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { GradientBackground } from '@/components/gradient-background';
import { AppColors } from '@/constants/theme';

export default function SignInScreen() {
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <GradientBackground>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent}>
          
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Welcome!</Text>
            <Text style={styles.subtitle}>Sign In to your account</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#888" style={styles.inputIcon} />
              <TextInput 
                placeholder="Email" 
                placeholderTextColor="#666" 
                style={styles.input} 
              />
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#888" style={styles.inputIcon} />
              <TextInput 
                placeholder="Password" 
                placeholderTextColor="#666" 
                secureTextEntry={!passwordVisible}
                style={styles.input} 
              />
              <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                <Ionicons name={passwordVisible ? "eye-off-outline" : "eye-outline"} size={20} color="#888" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.forgotPass}
            onPress={() => router.push('/forgot-password')}
            >
              <Text style={styles.forgotPassText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Sign In Button */}
            <TouchableOpacity 
              style={styles.signInButton}
              onPress={() => router.replace('/(tabs)')} // Navigate to Home
            >
              <LinearGradient
                colors={['#8A6FE8', '#6A4BC8']} // Purple gradient
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradientButton}
              >
                <Text style={styles.signInButtonText}>Sign In</Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={styles.signupRow}>
              <Text style={styles.signupText}>Don't have an account? </Text>
              <TouchableOpacity>
                <Text style={styles.signupLink}>Sign Up</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or login with</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Buttons */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="logo-apple" size={24} color="black" />
              <Text style={styles.socialButtonText}>Log In with Apple</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.socialButton}>
              <Image 
                source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg' }} // You might need a local asset here
                style={{ width: 24, height: 24 }} 
              />
              {/* Fallback icon if no image */}
              <View style={{ width: 10 }} /> 
              <Text style={styles.socialButtonText}>Log In with Google</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.guestButton}>
            <Text style={styles.guestText}>Don't want to sign up? <Text style={styles.guestLink}>Login as guest</Text></Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.background.primary },
  scrollContent: { padding: 24, paddingTop: 80 },
  header: { marginBottom: 40 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#F7FAFC', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#A0AEC0' },
  form: { marginBottom: 24 },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: "transparent",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: AppColors.input.border,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 16,
  },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, color: '#fff', fontSize: 16 },
  forgotPass: { alignSelf: 'flex-end', marginBottom: 24 },
  forgotPassText: { color: '#8A6FE8', fontSize: 14, fontWeight: '600' },
  signInButton: { borderRadius: 16, overflow: 'hidden', marginBottom: 24 },
  gradientButton: { paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  signInButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  signupRow: { flexDirection: 'row', justifyContent: 'center' },
  signupText: { color: '#aaa', fontSize: 14 },
  signupLink: { color: '#8A6FE8', fontSize: 14, fontWeight: 'bold' },
  dividerContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 24 },
  dividerLine: { flex: 1, height: 1, backgroundColor: '#2c2c40' },
  dividerText: { marginHorizontal: 16, color: '#666' },
  socialContainer: { gap: 16, marginBottom: 32 },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    height: 56,
  },
  socialButtonText: { color: '#000', fontSize: 16, fontWeight: '600', marginLeft: 8 },
  guestButton: { alignItems: 'center' },
  guestText: { color: '#aaa', fontSize: 14 },
  guestLink: { color: '#8A6FE8', fontWeight: 'bold' }
});