import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ResetPasswordScreen() {
  const [password, setPassword] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSetPassword = () => {
    // 1. Validate password (add your logic here)
    if (password.length < 1) return;

    // 2. Simulate API call to reset password
    setTimeout(() => {
      setIsSuccess(true);
    }, 500); 
  };

  const handleProceedToLogin = () => {
    // Navigate back to the Sign In screen, clearing the history so they can't go back
    router.dismissAll();
    router.replace('/sign-in');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Background Gradient */}
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f0c29']}
        style={StyleSheet.absoluteFillObject}
      />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.content}
        >
          {/* Header Title */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Sign in</Text>
          </View>

          <View style={styles.mainContent}>
            <Text style={styles.title}>Set a new password</Text>

            {!isSuccess ? (
              /* --- FORM STATE --- */
              <>
                <View style={styles.inputContainer}>
                  <Ionicons name="lock-closed-outline" size={20} color="#666" style={styles.inputIcon} />
                  <TextInput 
                    placeholder="Enter new password" 
                    placeholderTextColor="#666" 
                    style={styles.input}
                    secureTextEntry
                    value={password}
                    onChangeText={setPassword}
                  />
                </View>

                <TouchableOpacity style={styles.button} onPress={handleSetPassword}>
                  <LinearGradient
                    colors={['#8A6FE8', '#6A4BC8']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientButton}
                  >
                    <Text style={styles.buttonText}>Set password</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              /* --- SUCCESS STATE --- */
              <>
                <View style={styles.successMessageContainer}>
                  <Ionicons name="checkmark" size={20} color="#00ff00" style={styles.successIcon} />
                  <Text style={styles.successText}>Password successfully reset!</Text>
                </View>

                <TouchableOpacity style={styles.button} onPress={handleProceedToLogin}>
                  <LinearGradient
                    colors={['#8A6FE8', '#6A4BC8']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientButton}
                  >
                    <Text style={styles.buttonText}>Proceed to login</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            )}
          </View>

        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d1f' },
  safeArea: { flex: 1 },
  content: { flex: 1 },
  
  header: { paddingHorizontal: 24, paddingTop: 10, paddingBottom: 20 },
  headerTitle: { color: '#666', fontSize: 16, fontWeight: '500' },
  
  mainContent: { paddingHorizontal: 24, marginTop: 40 },
  title: { fontSize: 16, color: '#aaa', marginBottom: 16 }, // "Set a new password" is small in your design

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111120', // Or a very dark fill
    borderWidth: 1,
    borderColor: '#2c2c40',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
    marginBottom: 30,
  },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, color: '#fff', fontSize: 16 },

  button: { borderRadius: 16, overflow: 'hidden', width: '100%' },
  gradientButton: { paddingVertical: 16, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },

  // Success State Styles
  successMessageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  successIcon: { marginRight: 10, color: '#4ADE80' }, // bright green
  successText: { color: '#ccc', fontSize: 16 },
});