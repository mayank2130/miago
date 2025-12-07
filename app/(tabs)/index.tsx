import { GradientBackground } from "@/components/gradient-background";
import { Feather, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// --- Mock Data ---
const CATEGORIES = [
  {
    id: "1",
    title: "Alternate picking",
    image:
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500&q=80",
  },
  {
    id: "2",
    title: "Legato",
    image:
      "https://images.unsplash.com/photo-1550291652-6ea9114a47b1?w=500&q=80",
  },
  {
    id: "3",
    title: "Sweep picking",
    image:
      "https://images.unsplash.com/photo-1460039230329-eb070fc6c77c?w=500&q=80",
  },
];

const LESSONS = [
  {
    id: "l1",
    title: "Intro to Alternate Picking",
    author: "Amy Miller",
    duration: "7 mins",
    status: "Done",
    image:
      "https://images.unsplash.com/photo-1549297161-15f5d0233633?w=500&q=80",
  },
  {
    id: "l2",
    title: "Advanced Sweeping",
    author: "John Doe",
    duration: "15 mins",
    status: null,
    image:
      "https://images.unsplash.com/photo-1556449895-a33c9dba33dd?w=500&q=80",
  },
];

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // Filter Logic
  const filteredCategories = CATEGORIES.filter((c) =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredLessons = LESSONS.filter((l) =>
    l.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartSearch = () => {
    setIsSearching(true);
  };

  const handleEndSearch = () => {
    setSearchQuery("");
    setIsSearching(false);
    Keyboard.dismiss();
  };

  return (
    <GradientBackground>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SafeAreaView>
          {/* Header - Always visible */}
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

          {/* Search Bar - Transitions based on state */}
          <View style={styles.searchWrapper}>
            <View style={styles.searchContainer}>
              <TouchableOpacity
                onPress={isSearching ? handleEndSearch : undefined}
              >
                <Feather
                  name={isSearching ? "chevron-left" : "search"}
                  size={20}
                  color="#aaa"
                  style={styles.searchIcon}
                />
              </TouchableOpacity>
              <TextInput
                placeholder="Search"
                placeholderTextColor="#aaa"
                style={styles.searchInput}
                value={searchQuery}
                onFocus={handleStartSearch}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery("")}>
                  <Feather name="x" size={20} color="#aaa" />
                </TouchableOpacity>
              )}
            </View>
          </View>
          {!isSearching ? (
            // --- STANDARD HOME VIEW ---
            <>
              <Section title="Foundations" data={CATEGORIES} />
              <Section title="Mechanics" data={CATEGORIES} />
              <Section title="Styles" data={CATEGORIES} />
            </>
          ) : (
            // --- SEARCH RESULTS VIEW ---
            <View style={styles.searchResultsContainer}>
              {searchQuery.length === 0 ? (
                <></>
              ) : filteredCategories.length === 0 &&
                filteredLessons.length === 0 ? (
                <Text style={styles.noResultsText}>No results found</Text>
              ) : (
                <>
                  {/* Matched Categories */}
                  {filteredCategories.length > 0 && (
                    <Section title="Categories" data={filteredCategories} />
                  )}

                  {/* Matched Lessons */}
                  {filteredLessons.length > 0 && (
                    <View style={styles.lessonsContainer}>
                      <Text style={styles.sectionTitle}>Lessons</Text>
                      {filteredLessons.map((lesson) => (
                        <LessonCard key={lesson.id} item={lesson} />
                      ))}
                    </View>
                  )}
                </>
              )}
            </View>
          )}

          {/* Bottom spacer */}
          <View style={{ height: 80 }} />
        </SafeAreaView>
      </ScrollView>
    </GradientBackground>
  );
}

// --- Sub-Components ---

const Section = ({ title, data }: { title: string; data: any[] }) => (
  <View style={styles.sectionContainer}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <TouchableOpacity>
        <Text style={styles.viewAll}>View all</Text>
      </TouchableOpacity>
    </View>
    <FlatList
      horizontal
      data={data}
      keyExtractor={(item) => item.id}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push({ pathname: "/(tabs)/category/[id]", params: { id: item.id, title: item.title } })}
        >
          <ImageBackground
            source={{ uri: item.image }}
            style={styles.cardImage}
            imageStyle={{ borderRadius: 16 }}
          >
            <LinearGradient
              colors={["rgba(0,0,0,0.3)", "rgba(0,0,0,0.8)"]}
              style={styles.cardOverlay}
            >
              <Text style={styles.cardTitle}>{item.title}</Text>
            </LinearGradient>
          </ImageBackground>
        </TouchableOpacity>
      )}
    />
  </View>
);

const LessonCard = ({ item }: { item: any }) => (
  <View style={styles.lessonCard}>
    <View style={styles.lessonHeader}>
      <Text style={styles.lessonTitle}>{item.title}</Text>
      <Ionicons name="bookmark-outline" size={24} color="#fff" />
    </View>

    <View style={styles.lessonMeta}>
      <Text style={styles.lessonAuthor}>
        {item.author} • {item.duration}
      </Text>
      {item.status === "Done" && (
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>Done</Text>
        </View>
      )}
    </View>

    <Image source={{ uri: item.image }} style={styles.lessonImage} />

    <View style={styles.lessonActions}>
      <TouchableOpacity style={styles.actionBtnPrimary}>
        <Text style={styles.actionBtnTextPrimary}>Learn</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.actionBtnSecondary}>
        <Text style={styles.actionBtnTextSecondary}>Practice</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// --- Styles ---

const styles = StyleSheet.create({
  container: { flex: 1 }, // Removed bg color as it's handled by GradientBackground
  scrollContent: { paddingBottom: 20 },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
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
  headerIcons: { flexDirection: "row", gap: 15 },
  iconBtn: { padding: 4 },

  // Search
  searchWrapper: { paddingHorizontal: 20, marginBottom: 20 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161622",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2c2c40",
    paddingHorizontal: 15,
    height: 50,
  },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, color: "#fff", fontSize: 16 },

  // Sections
  sectionContainer: { marginBottom: 25 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  sectionTitle: { color: "#ddd", fontSize: 18, fontWeight: "500" },
  viewAll: { color: "#aaa", fontSize: 12 },
  listContent: { paddingLeft: 20 },
  card: { width: 140, height: 140, marginRight: 15 },
  cardImage: { width: "100%", height: "100%", justifyContent: "flex-end" },
  cardOverlay: { padding: 10, borderRadius: 16, borderTopLeftRadius: 0, borderTopRightRadius: 0 },
  cardTitle: { color: "#fff", fontSize: 14, fontWeight: "600" },

  // Search Results & Lesson Card
  searchResultsContainer: { paddingHorizontal: 0 },
  noResultsText: {
    color: "#aaa",
    fontSize: 16,
    paddingHorizontal: 20,
    marginTop: 10,
  },
  lessonsContainer: { paddingHorizontal: 20, marginTop: 10 },

  lessonCard: { marginBottom: 30 },
  lessonHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  lessonTitle: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  lessonMeta: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  lessonAuthor: { color: "#aaa", fontSize: 14, marginRight: 10 },
  statusBadge: {
    backgroundColor: "#22c55e",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: { color: "#fff", fontSize: 10, fontWeight: "bold" },

  lessonImage: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 16,
  },

  lessonActions: { flexDirection: "row", gap: 12 },
  actionBtnPrimary: {
    flex: 1,
    backgroundColor: "#2e2e42",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#8A6FE8",
  },
  actionBtnTextPrimary: { color: "#fff", fontWeight: "600" },
  actionBtnSecondary: {
    flex: 1,
    backgroundColor: "transparent",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2c2c40",
  },
  actionBtnTextSecondary: { color: "#fff", fontWeight: "600" },
});
