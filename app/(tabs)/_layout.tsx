import { HapticTab } from "@/components/haptic-tab";
import { Image } from "expo-image";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#FFFFFF",
        tabBarInactiveTintColor: "#666666",
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: "#000000",
          paddingTop: 10,
          borderTopWidth: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <Image
              source={require("@/assets/images/home.svg")}
              style={{ width: 24, height: 24 }}
              tintColor={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <Image
              source={require("@/assets/images/stats.svg")}
              style={{ width: 24, height: 24 }}
              tintColor={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="blend"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <Image
              source={require("@/assets/images/blend.svg")}
              style={{ width: 24, height: 24 }}
              tintColor={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="swatch-box"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <Image
              source={require("@/assets/images/swatch-box.svg")}
              style={{ width: 44, height: 44 }}
              tintColor={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "",
          tabBarIcon: ({ color }) => (
            <Image
              source={require("@/assets/images/profile.svg")}
              style={{ width: 24, height: 24 }}
              tintColor={color}
            />
          ),
        }}
      />
      {/* Category and Lesson screens - same tab bar */}
      <Tabs.Screen
        name="category/[id]"
        options={{
          href: null, // Hide from tab bar but keep tabs visible
          title: "",
        }}
      />
      <Tabs.Screen
        name="lesson/[id]"
        options={{
          href: null, // Hide from tab bar but keep tabs visible
          title: "",
        }}
      />
    </Tabs>
  );
}
