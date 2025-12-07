import { GradientBackground } from "@/components/gradient-background";
import { AppColors } from "@/constants/theme";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { ImageBackground } from "expo-image";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    AppState,
    Dimensions,
    Image,
    Modal,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

// --- Mock Data ---
const LESSON_DATA = {
  id: "1",
  title: "Intro to Alternate Picking",
  author: "Amy Miller",
  duration: "7 mins",
  diamonds: 5,
  description:
    "Get started with the basics of alternate picking and understand how it enhances your speed and accuracy.",
  videoUrl:
    "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
};

const formatTime = (millis: number): string => {
  const totalSeconds = Math.floor(millis / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  }
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

// --- GLASS BUTTON ---
const GlassButton = ({ size = 64, onPress, children }: any) => (
  <TouchableOpacity
    style={[
      styles.glassButton,
      { width: size, height: size, borderRadius: size / 2 },
    ]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <ImageBackground
      source={require("@/assets/images/glassbtn.svg")}
      style={styles.glassBlur}
    >
      <View style={styles.glassContent}>{children}</View>
    </ImageBackground>
  </TouchableOpacity>
);

// --- VIDEO CONTENT COMPONENT ---
const VideoPlayerContent = ({
  player,
  isFullscreen,
  toggleFullscreen,
  lessonTitle,
  showControls,
  setShowControls,
  hasStarted,
  setHasStarted,
  isLoading,
  setIsLoading,
  isPlaying,
  setIsPlaying,
  position,
  duration,
}: any) => {
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clear timeout on unmount to prevent memory leaks
  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  const resetControlsTimeout = useCallback(() => {
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(
        () => setShowControls(false),
        3000
      );
    }
  }, [isPlaying, setShowControls]);

  const handlePlayPause = async () => {
    if (isPlaying) {
      player.pause();
    } else {
      if (!hasStarted) {
        setIsLoading(true);
        setHasStarted(true);
      }
      player.play();
    }
    setShowControls(true);
    resetControlsTimeout();
  };

  const handleSkip = (seconds: number) => {
    const currentSeconds = player.currentTime;
    const newPosition = currentSeconds + seconds;
    player.currentTime = newPosition;
    setShowControls(true);
    resetControlsTimeout();
  };

  const handleSeek = (percentage: number) => {
    if (player.duration > 0) {
      player.currentTime = percentage * player.duration;
      // Reset timeout so controls stay visible while seeking
      resetControlsTimeout();
    }
  };

  const handleOverlayTap = () => {
    if (!hasStarted) return;

    if (!showControls) {
      setShowControls(true);
      resetControlsTimeout();
    } else {
      setShowControls(false);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    }
  };

  const progress = duration > 0 ? position / duration : 0;

  return (
    <View
      style={[styles.videoContainer, isFullscreen && styles.fullscreenVideo]}
    >
      <VideoView
        player={player}
        style={styles.video}
        contentFit={isFullscreen ? "contain" : "cover"}
        nativeControls={false}
      />

      <TouchableWithoutFeedback onPress={handleOverlayTap}>
        <View style={StyleSheet.absoluteFill} />
      </TouchableWithoutFeedback>

      {!hasStarted && (
        <View style={styles.initialOverlayContainer} pointerEvents="box-none">
          <View style={styles.initialOverlayDim} />
          <TouchableOpacity
            style={styles.initialPlayButtonWrapper}
            onPress={handlePlayPause}
            activeOpacity={0.8}
          >
            <GlassButton size={96} onPress={handlePlayPause}>
              {isLoading ? (
                <ActivityIndicator size="large" color="#fff" />
              ) : (
                <Ionicons
                  name="play"
                  size={40}
                  color="#fff"
                  style={styles.playIcon}
                />
              )}
            </GlassButton>
          </TouchableOpacity>
        </View>
      )}

      {hasStarted && showControls && (
        <View style={styles.controlsOverlay} pointerEvents="box-none">
          {/* Top Bar */}
          <View
            style={[
              styles.topBar,
              { zIndex: 100, paddingTop: isFullscreen ? 40 : 12 },
            ]}
          >
            {isFullscreen && (
              <TouchableOpacity
                style={styles.videoBackButton}
                onPress={toggleFullscreen}
                hitSlop={{ top: 20, bottom: 20, left: 20, right: 20 }}
              >
                <Feather name="chevron-left" size={24} color="#fff" />
                <Text style={styles.videoBackText}>back</Text>
              </TouchableOpacity>
            )}
          </View>

           {/* Center Buttons */}
           <View style={styles.centerControls}>
             <GlassButton size={64} onPress={() => handleSkip(-15)}>
               <View style={styles.skipIconContainer}>
                 <Feather name="rotate-ccw" size={32} color="#fff" />
                 <Text style={styles.skipText}>15</Text>
               </View>
             </GlassButton>

             <GlassButton size={96} onPress={handlePlayPause}>
               {isLoading ? (
                 <ActivityIndicator size="large" color="#fff" />
               ) : (
                 <Ionicons
                   name={isPlaying ? "pause" : "play"}
                   size={40}
                   color="#fff"
                   style={!isPlaying && styles.playIcon}
                 />
               )}
             </GlassButton>

             <GlassButton size={64} onPress={() => handleSkip(15)}>
               <View style={styles.skipIconContainer}>
                 <Feather name="rotate-cw" size={32} color="#fff" />
                 <Text style={styles.skipText}>15</Text>
               </View>
             </GlassButton>
           </View>

          {/* Bottom Bar */}
          <View
            style={[
              styles.bottomBar,
              { paddingBottom: isFullscreen ? 40 : 12 },
            ]}
          >
            <View style={styles.progressContainer}>
              <View style={styles.progressBarWrapper}>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${progress * 100}%` },
                    ]}
                  />
                </View>
                <TouchableOpacity
                  style={styles.seekTouchArea}
                  onPress={(e) => {
                    const trackWidth = isFullscreen
                      ? SCREEN_WIDTH - 80
                      : SCREEN_WIDTH - 80;
                    handleSeek(
                      Math.max(
                        0,
                        Math.min(1, (e as any).nativeEvent.locationX / trackWidth)
                      )
                    );
                  }}
                />
              </View>
              <Text style={styles.timeText}>
                {formatTime(position)} / {formatTime(duration)}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.fullscreenButton}
              onPress={toggleFullscreen}
            >
              <Feather
                name={isFullscreen ? "minimize" : "maximize"}
                size={20}
                color="#fff"
              />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default function LessonScreen() {
  const { id, title, tab } = useLocalSearchParams<{
    id: string;
    title: string;
    tab?: string;
  }>();
  const [activeTab, setActiveTab] = useState<"learn" | "practice">(
    tab === "practice" ? "practice" : "learn"
  );

  // State for Video Player
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const player = useVideoPlayer(LESSON_DATA.videoUrl, (player) => {
    player.loop = true;
  });

  const lessonTitle = title || LESSON_DATA.title;

  // --- LIFECYCLE FIXES ---

  // 1. Pause video when navigating away (User hits Back)
  useFocusEffect(
    useCallback(() => {
      // Screen focused
      return () => {
        // Screen unfocused (navigated away)
        if (player) player.pause();
      };
    }, [player])
  );

  // 2. Pause video when App goes to background (User swipes app away)
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (nextAppState) => {
      if (nextAppState === "background" || nextAppState === "inactive") {
        if (player) player.pause();
      }
    });

    return () => {
      subscription.remove();
    };
  }, [player]);

  // 3. Player Event Listeners
  useEffect(() => {
    const subscription = player.addListener("playingChange", (event) => {
      setIsPlaying(event.isPlaying);
      if (event.isPlaying && !hasStarted) {
        setHasStarted(true);
      }
      setIsLoading(false);
    });

    return () => {
      subscription.remove();
    };
  }, [player, hasStarted]);

  useEffect(() => {
    const subscription = player.addListener("statusChange", (status) => {
      setPosition(player.currentTime * 1000);
      if (player.duration) {
        setDuration(player.duration * 1000);
      }
    });
    return () => {
      subscription.remove();
    };
  }, [player]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    // Ensure controls are visible when entering fullscreen so user isn't lost
    setShowControls(true);
  };

  const playerProps = {
    player,
    lessonTitle,
    showControls,
    setShowControls,
    hasStarted,
    setHasStarted,
    isLoading,
    setIsLoading,
    isPlaying,
    setIsPlaying,
    position,
    duration,
    toggleFullscreen,
  };

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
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

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Feather name="chevron-left" size={20} color="#fff" />
            <Text style={styles.backText}>back</Text>
          </TouchableOpacity>

          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tabButton,
                activeTab === "learn" && styles.tabButtonActive,
              ]}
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
              style={[
                styles.tabButton,
                activeTab === "practice" && styles.tabButtonActive,
              ]}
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

          {/* NORMAL PLAYER */}
          <VideoPlayerContent {...playerProps} isFullscreen={false} />

          {/* FULLSCREEN MODAL */}
          <Modal
            visible={isFullscreen}
            animationType="fade"
            transparent={false} // Ensure it's opaque for better surface rendering
            supportedOrientations={["portrait", "landscape"]}
            onRequestClose={toggleFullscreen}
          >
            {/* Dark background for the modal */}
            <View style={styles.fullscreenContainer}>
              <StatusBar hidden={true} />
              <VideoPlayerContent {...playerProps} isFullscreen={true} />
            </View>
          </Modal>

          <View style={styles.lessonInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.lessonTitle}>{lessonTitle}</Text>
              <TouchableOpacity>
                <Ionicons name="bookmark-outline" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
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
            <Text style={styles.description}>{LESSON_DATA.description}</Text>
          </View>

          {activeTab === "practice" && (
            <View style={styles.practiceContent}>
              <Text style={styles.practiceTitle}>Practice Mode</Text>
              <Text style={styles.practiceDescription}>
                Put your skills to the test with interactive exercises and
                backing tracks.
              </Text>
              <TouchableOpacity style={styles.startPracticeBtn}>
                <Text style={styles.startPracticeBtnText}>
                  Start Practice Session
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </GradientBackground>
  );
}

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
  backButton: { flexDirection: "row", alignItems: "center", marginBottom: 20 },
  backText: { color: "#fff", fontSize: 16, marginLeft: 4 },
  tabContainer: {
    flexDirection: "row",
    marginBottom: 20,
    borderColor: AppColors.input.border,
    borderWidth: 1,
    padding: 5,
    borderRadius: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
    borderRadius: 12,
  },
  tabButtonActive: { backgroundColor: "#fff" },
  tabButtonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  tabButtonTextActive: { color: "#000" },

  // VIDEO STYLES
  videoContainer: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 20,
    position: "relative",
    backgroundColor: "#000",
  },

  // FIXED FULLSCREEN STYLES (Removed Rotation)
  fullscreenContainer: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  fullscreenVideo: {
    width: "100%",
    height: "100%",
    borderRadius: 0,
    marginBottom: 0,
  },
  video: { width: "100%", height: "100%" },

  initialOverlayContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },
  initialOverlayDim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  initialPlayButtonWrapper: { width: 96, height: 96 },
  glassButton: {
    overflow: "hidden",
    position: "relative",
    justifyContent: "center",
    alignItems: "center",
  },
  glassBlur: { ...StyleSheet.absoluteFillObject },
  glassInner: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000",
    opacity: 0.25,
  },
  glassContent: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2,
  },

  controlsOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "space-between",
    zIndex: 10,
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  videoBackButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 8,
  },
  videoBackText: { color: "#fff", fontSize: 16, marginLeft: 4 },
  centerControls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
   skipIconContainer: { 
     alignItems: "center", 
     justifyContent: "center",
     position: "relative",
     width: 32,
     height: 32,
   },
   skipText: { 
     color: "#fff", 
     fontSize: 12, 
     fontWeight: "bold",
     position: "absolute",
     top: "50%",
     left: "50%",
     transform: [{ translateX: -7 }, { translateY: -7 }],
   },
   playIcon: { marginLeft: 5 },
  bottomBar: { paddingHorizontal: 16, paddingBottom: 12 },
  videoInfo: { marginBottom: 8 },
  videoTitleText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  videoCategory: { color: "#aaa", fontSize: 12 },
  progressContainer: { flexDirection: "row", alignItems: "center", gap: 12 },
  progressBarWrapper: {
    flex: 1,
    height: 20,
    justifyContent: "center",
    position: "relative",
  },
  progressTrack: {
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#fff", borderRadius: 2 },
  seekTouchArea: { ...StyleSheet.absoluteFillObject },
  timeText: { color: "#fff", fontSize: 12, minWidth: 90, textAlign: "right" },
  fullscreenButton: {
    position: "absolute",
    right: 16,
    bottom: 40,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    alignItems: "center",
    justifyContent: "center",
  },

  lessonInfo: { marginBottom: 24 },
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
  metaText: { color: "#aaa", fontSize: 14 },
  dotSeparator: { color: "#666", fontSize: 14, marginHorizontal: 8 },
  diamondBadge: { flexDirection: "row", alignItems: "center", gap: 4 },
  diamondText: { color: "#8A6FE8", fontSize: 14, fontWeight: "600" },
  description: { fontSize: 15, color: "#aaa", lineHeight: 24 },
  practiceContent: { marginTop: 10 },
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
  startPracticeBtnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
