import { GradientBackground } from "@/components/gradient-background";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// Mock lesson data - in real app this would come from API/state
const LESSON_DATA = {
  id: "1",
  title: "Intro to Alternate Picking",
  author: "Amy Miller",
  duration: "7 mins",
  diamonds: 5,
  description:
    "Get started with the basics of alternate picking and understand how it enhances your speed and accuracy.",
  videoThumbnail:
    "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&q=80",
};

export default function LessonScreen() {
  const { id, title, tab } = useLocalSearchParams<{ id: string; title: string; tab?: string }>();
  const [activeTab, setActiveTab] = useState<"learn" | "practice">(
    tab === "practice" ? "practice" : "learn"
  );

  // Use passed title or fallback to mock data
  const lessonTitle = title || LESSON_DATA.title;

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.userInfo}>
              <Image
                source={{ uri: "https://i.pravatar.cc/150?img=5" }}
                style={styles.avatar}
              />
              <View style={styles.userTextContainer}>
                <Text style={styles.userName}>Knight</Text>
                <View style={styles.progressBarBg}>
                  <View style={styles.progressBarFill} />
                </View>
              </View>
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.iconBtn}>
                <Feather name="bookmark" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <Feather name="menu" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Feather name="chevron-left" size={20} color="#fff" />
            <Text style={styles.backText}>back</Text>
          </TouchableOpacity>

          {/* Tab Buttons */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === "learn" && styles.tabButtonActive]}
              onPress={() => setActiveTab("learn")}
            >
              <Text
                style={[
                  styles.tabButtonText,
                  activeTab === "learn" && styles.tabButtonTextActive,
                ]}
              >
                Learn
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === "practice" && styles.tabButtonActive]}
              onPress={() => setActiveTab("practice")}
            >
              <Text
                style={[
                  styles.tabButtonText,
                  activeTab === "practice" && styles.tabButtonTextActive,
                ]}
              >
                Practice
              </Text>
            </TouchableOpacity>
          </View>

          {/* Video Player */}
          <TouchableOpacity style={styles.videoContainer} activeOpacity={0.9}>
            <Image
              source={{ uri: LESSON_DATA.videoThumbnail }}
              style={styles.videoThumbnail}
            />
            {/* Dark overlay */}
            <View style={styles.videoOverlay} />
            {/* Play button */}
            <View style={styles.playButton}>
              <Ionicons name="play" size={32} color="#fff" style={styles.playIcon} />
            </View>
          </TouchableOpacity>

          {/* Lesson Info */}
          <View style={styles.lessonInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.lessonTitle}>{lessonTitle}</Text>
              <TouchableOpacity>
                <Ionicons name="bookmark-outline" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Meta info */}
            <View style={styles.metaContainer}>
              <Text style={styles.metaText}>{LESSON_DATA.author}</Text>
              <Text style={styles.dotSeparator}>•</Text>
              <Text style={styles.metaText}>{LESSON_DATA.duration}</Text>
              <Text style={styles.dotSeparator}>•</Text>
              <View style={styles.diamondBadge}>
                <MaterialCommunityIcons
                  name="diamond-stone"
                  size={16}
                  color="#8A6FE8"
                />
                <Text style={styles.diamondText}>{LESSON_DATA.diamonds}</Text>
              </View>
            </View>

            {/* Description */}
            <Text style={styles.description}>{LESSON_DATA.description}</Text>
          </View>

          {/* Practice Tab Content */}
          {activeTab === "practice" && (
            <View style={styles.practiceContent}>
              <Text style={styles.practiceTitle}>Practice Mode</Text>
              <Text style={styles.practiceDescription}>
                Put your skills to the test with interactive exercises and backing tracks.
              </Text>
              <TouchableOpacity style={styles.startPracticeBtn}>
                <Text style={styles.startPracticeBtnText}>Start Practice Session</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    borderWidth: 2,
    borderColor: "#8A6FE8",
  },
  userTextContainer: {
    marginLeft: 10,
  },
  userName: {
    color: "#E94560",
    fontWeight: "bold",
    fontSize: 14,
    marginBottom: 4,
  },
  progressBarBg: {
    width: 80,
    height: 6,
    backgroundColor: "#2c2c40",
    borderRadius: 3,
  },
  progressBarFill: {
    width: "60%",
    height: "100%",
    backgroundColor: "#8A6FE8",
    borderRadius: 3,
  },
  headerIcons: {
    flexDirection: "row",
    gap: 15,
  },
  iconBtn: {
    padding: 4,
  },

  // Back button
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    marginLeft: 4,
  },

  // Tabs
  tabContainer: {
    flexDirection: "row",
    marginBottom: 20,
    gap: 0,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1c1c2e",
    borderRadius: 12,
  },
  tabButtonActive: {
    backgroundColor: "#fff",
  },
  tabButtonText: {
    color: "#aaa",
    fontSize: 16,
    fontWeight: "600",
  },
  tabButtonTextActive: {
    color: "#000",
  },

  // Video
  videoContainer: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 20,
    position: "relative",
  },
  videoThumbnail: {
    width: "100%",
    height: "100%",
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: -32,
    marginLeft: -32,
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    alignItems: "center",
    justifyContent: "center",
  },
  playIcon: {
    marginLeft: 4, // Optical centering for play icon
  },

  // Lesson Info
  lessonInfo: {
    marginBottom: 24,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  lessonTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fff",
    flex: 1,
    marginRight: 12,
  },
  metaContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  metaText: {
    color: "#aaa",
    fontSize: 14,
  },
  dotSeparator: {
    color: "#666",
    fontSize: 14,
    marginHorizontal: 8,
  },
  diamondBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  diamondText: {
    color: "#8A6FE8",
    fontSize: 14,
    fontWeight: "600",
  },
  description: {
    fontSize: 15,
    color: "#aaa",
    lineHeight: 24,
  },

  // Practice content
  practiceContent: {
    marginTop: 10,
  },
  practiceTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 8,
  },
  practiceDescription: {
    fontSize: 15,
    color: "#aaa",
    lineHeight: 22,
    marginBottom: 24,
  },
  startPracticeBtn: {
    backgroundColor: "#8A6FE8",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  startPracticeBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

