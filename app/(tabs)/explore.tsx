import { GradientBackground } from "@/components/gradient-background";
import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  return (
      <GradientBackground>
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
        <SafeAreaView style={styles.safeArea}>
            {/* Header Section */}
            <View style={styles.header}>
              <Image
                source={{ uri: "https://i.pravatar.cc/150?img=5" }}
                style={styles.avatar}
              />
              <Text style={styles.userName}>Sophia Crown</Text>
            </View>

            {/* Progress Card */}
            <View style={styles.card}>
              <View style={styles.progressHeader}>
                <View style={styles.rankContainer}>
                  <FontAwesome5
                    name="chess-knight"
                    size={16}
                    color="#E94560"
                    style={{ marginRight: 8 }}
                  />
                  <Text style={styles.rankText}>Knight</Text>
                </View>
                <View style={styles.pointsContainer}>
                  <Ionicons
                    name="diamond-outline"
                    size={16}
                    color="#8A6FE8"
                    style={{ marginRight: 4 }}
                  />
                  <Text style={styles.pointsText}>84 / 150</Text>
                </View>
              </View>

              <View style={styles.progressBarBg}>
                <LinearGradient
                  colors={["#8A6FE8", "#6A4BC8"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.progressBarFill, { width: "56%" }]} // 84/150 is approx 56%
                />
              </View>

              <Text style={styles.progressDetailText}>
                66 string points away from{" "}
                <Text style={styles.nextRankText}>
                  <FontAwesome5 name="chess-queen" size={14} /> Queen
                </Text>
              </Text>

              <TouchableOpacity>
                <Text style={styles.linkText}>See all tiers</Text>
              </TouchableOpacity>
            </View>

            {/* Content Section */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Content</Text>
              <View style={styles.card}>
                <ListItem label="Saved lessons" icon="chevron-forward" />
                <View style={styles.divider} />
                <ListItem label="Recently watched" icon="chevron-forward" />
              </View>
            </View>

            {/* General Section */}
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>General</Text>
              <View style={styles.card}>
                <ListItem
                  label="Name"
                  value="Sophia Crown"
                  icon="pencil-outline"
                  isEditIcon
                />
              </View>
            </View>

            {/* Extra padding for tab bar */}
            <View style={{ height: 20 }} />
        </SafeAreaView>
          </ScrollView>
      </GradientBackground>
  );
}

// Reusable List Item Component
const ListItem = ({
  label,
  value,
  icon,
  isEditIcon,
}: {
  label: string;
  value?: string;
  icon: any;
  isEditIcon?: boolean;
}) => (
  <TouchableOpacity style={styles.listItem}>
    <Text style={styles.listItemLabel}>{label}</Text>
    <View style={styles.listItemRight}>
      {value && <Text style={styles.listItemValue}>{value}</Text>}
      <Ionicons
        name={icon}
        size={20}
        color={isEditIcon ? "#fff" : "#666"}
        style={{ marginLeft: 10 }}
      />
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d0d1f" },
  safeArea: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 20 },

  header: { alignItems: "center", marginBottom: 30 },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#8A6FE8",
    marginBottom: 16,
  },
  userName: { fontSize: 24, fontWeight: "bold", color: "#fff" },

  card: {
    backgroundColor: "#1c1c2e",
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  rankContainer: { flexDirection: "row", alignItems: "center" },
  rankText: { color: "#E94560", fontWeight: "bold", fontSize: 16 },
  pointsContainer: { flexDirection: "row", alignItems: "center" },
  pointsText: { color: "#8A6FE8", fontWeight: "600", fontSize: 14 },

  progressBarBg: {
    height: 8,
    backgroundColor: "#2c2c40",
    borderRadius: 4,
    marginBottom: 12,
  },
  progressBarFill: { height: "100%", borderRadius: 4 },

  progressDetailText: { color: "#aaa", fontSize: 14, marginBottom: 8 },
  nextRankText: { color: "#d946ef", fontWeight: "bold" },
  linkText: {
    color: "#8A6FE8",
    fontSize: 14,
    fontWeight: "600",
    textDecorationLine: "underline",
  },

  sectionContainer: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 12,
  },

  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
  },
  listItemLabel: { color: "#aaa", fontSize: 16 },
  listItemRight: { flexDirection: "row", alignItems: "center" },
  listItemValue: { color: "#fff", fontSize: 16, marginRight: 8 },
  divider: { height: 1, backgroundColor: "#2c2c40" },
});
