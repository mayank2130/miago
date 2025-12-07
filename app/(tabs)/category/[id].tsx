import { GradientBackground } from "@/components/gradient-background";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// --- Mock Data for the Category ---
const LESSONS_DATA = [
  {
    id: "1",
    title: "Intro to Alternate Picking",
    author: "Amy Miller",
    duration: "7 mins",
    diamonds: 5,
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500&q=80",
  },
  {
    id: "2",
    title: "Downstroke & Upstroke Control",
    author: "Kay Stone",
    duration: "4 mins",
    diamonds: 8,
    image: "https://images.unsplash.com/photo-1460039230329-eb070fc6c77c?w=500&q=80",
  },
  {
    id: "3",
    title: "Speed Building Exercises",
    author: "John Petrucci",
    duration: "12 mins",
    diamonds: 10,
    image: "https://images.unsplash.com/photo-1550291652-6ea9114a47b1?w=500&q=80",
  },
];

export default function CategoryScreen() {
  const { id, title } = useLocalSearchParams<{ id: string; title: string }>();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLessons = LESSONS_DATA.filter((lesson) =>
    lesson.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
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
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Feather name="chevron-left" size={24} color="#fff" />
            <Text style={styles.backText}>back</Text>
          </TouchableOpacity>

          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.categoryTitle}>{title || "Category"}</Text>
            <Text style={styles.categoryDescription}>
              Develop accuracy, timing, and control through mastering this technique.
            </Text>
          </View>

          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Feather name="search" size={20} color="#aaa" style={styles.searchIcon} />
            <TextInput
              placeholder={`Search in ${title || "category"}`}
              placeholderTextColor="#aaa"
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery("")}>
                <Feather name="x" size={20} color="#aaa" />
              </TouchableOpacity>
            )}
          </View>

          {/* Lesson List */}
          <View style={styles.lessonsList}>
            {filteredLessons.length === 0 ? (
              <Text style={styles.noResultsText}>No lessons found</Text>
            ) : (
              filteredLessons.map((lesson) => (
                <LessonCard item={lesson} key={lesson.id as string} />
              ))
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
}

const LessonCard = ({ item, key }: { item: any, key: string }) => {
  const navigateToLesson = (tab?: "learn" | "practice") => {
    router.push({
      pathname: "/(tabs)/lesson/[id]",
      params: { id: item.id, title: item.title, tab: tab || "learn" },
    });
  };

  return (
    <TouchableOpacity
      style={styles.cardContainer}
      activeOpacity={0.9}
      onPress={() => navigateToLesson()}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.lessonTitle}>{item.title}</Text>
        <TouchableOpacity>
          <Ionicons name="bookmark-outline" size={22} color="#fff" />
        </TouchableOpacity>
      </View>

      <View style={styles.metaContainer}>
        <Text style={styles.metaText}>{item.author}</Text>
        <Text style={styles.dotSeparator}>•</Text>
        <Text style={styles.metaText}>{item.duration}</Text>
        <Text style={styles.dotSeparator}>•</Text>
        <View style={styles.diamondBadge}>
          <MaterialCommunityIcons name="diamond-stone" size={14} color="#8A6FE8" />
          <Text style={styles.diamondText}>{item.diamonds}</Text>
        </View>
      </View>

      <Image source={{ uri: item.image }} style={styles.lessonImage} />

      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButton} onPress={() => navigateToLesson("learn")}>
          <Text style={styles.actionButtonText}>Learn</Text>
        </TouchableOpacity>
        <View style={{ width: 12 }} />
        <TouchableOpacity style={styles.actionButton} onPress={() => navigateToLesson("practice")}>
          <Text style={styles.actionButtonText}>Practice</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 20 },
  
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 16,
  },
  userInfo: { flexDirection: "row", alignItems: "center" },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    borderWidth: 2,
    borderColor: "#8A6FE8",
  },
  userTextContainer: { marginLeft: 10 },
  userName: { color: "#E94560", fontWeight: "bold", fontSize: 14, marginBottom: 4 },
  progressBarBg: { width: 80, height: 6, backgroundColor: "#2c2c40", borderRadius: 3 },
  progressBarFill: { width: "60%", height: "100%", backgroundColor: "#8A6FE8", borderRadius: 3 },
  headerIcons: { flexDirection: "row", gap: 15 },
  iconBtn: { padding: 4 },

  backButton: { flexDirection: "row", alignItems: "center", marginBottom: 24 },
  backText: { color: "#fff", fontSize: 16, marginLeft: 4 },

  titleSection: { marginBottom: 24 },
  categoryTitle: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 8 },
  categoryDescription: { fontSize: 15, color: "#aaa", lineHeight: 22 },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161622",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2c2c40",
    paddingHorizontal: 15,
    height: 50,
    marginBottom: 30,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, color: "#fff", fontSize: 15 },
  noResultsText: { color: "#aaa", fontSize: 16, textAlign: "center", marginTop: 20 },

  lessonsList: { gap: 32 },
  cardContainer: { flexDirection: "column" },
  cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 },
  lessonTitle: { fontSize: 18, fontWeight: "600", color: "#fff", flex: 1, marginRight: 10 },
  metaContainer: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  metaText: { color: "#aaa", fontSize: 13 },
  dotSeparator: { color: "#666", fontSize: 13, marginHorizontal: 6 },
  diamondBadge: { flexDirection: "row", alignItems: "center", gap: 4 },
  diamondText: { color: "#8A6FE8", fontSize: 13, fontWeight: "600" },
  lessonImage: { width: "100%", height: 180, borderRadius: 12, marginBottom: 16, backgroundColor: "#2c2c40" },
  actionsRow: { flexDirection: "row" },
  actionButton: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#3a3a52",
    backgroundColor: "#1c1c2e",
    alignItems: "center",
    justifyContent: "center",
  },
  actionButtonText: { color: "#fff", fontSize: 15, fontWeight: "500" },
});

