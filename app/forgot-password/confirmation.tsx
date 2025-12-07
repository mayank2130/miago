import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { GradientBackground } from '@/components/gradient-background';
import { AppColors } from '@/constants/theme';

export default function ConfirmationScreen() {
  return (
    <GradientBackground>
      <StatusBar style="light" />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          
          {/* Back Button - navigates back to the email input screen */}
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color="#fff" />
            <Text style={styles.backButtonText}>back</Text>
          </TouchableOpacity>

          <View style={styles.textContainer}>
            <Text style={styles.title}>Check your inbox for a password reset link!</Text>
            <Text style={styles.subtitle}>(Link will be active for 24 hours)</Text>
          </View>

        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.background.primary },
  safeArea: { flex: 1 },
  content: { flex: 1, padding: 24 },
  backButton: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
  backButtonText: { color: '#fff', fontSize: 16, marginLeft: 8 },
  textContainer: { marginTop: 30 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff', marginBottom: 16, lineHeight: 34 },
  subtitle: { fontSize: 16, color: '#aaa' },
});