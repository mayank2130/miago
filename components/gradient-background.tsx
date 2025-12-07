import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';

interface GradientBackgroundProps {
  children?: React.ReactNode;
  style?: ViewStyle;
}

export function GradientBackground({ children, style }: GradientBackgroundProps) {    
    return (
        <LinearGradient
          // 1. The Deep Purple Background
          colors={['#140527', '#0d0d1f', '#140527']}
          style={[styles.container, style]}
        >
          {/* 2. The Glowing Orb (Replaced Image with Radial Gradient SVG) */}
          <View style={styles.orbContainer}>
            <Svg height="100%" width="100%" viewBox="0 0 100 100">
              <Defs>
                <RadialGradient
                  id="grad"
                  cx="50%" cy="50%" rx="50%" ry="50%" // Center and Radius
                  fx="50%" fy="50%" // Focal point
                  gradientUnits="userSpaceOnUse"
                >
                  {/* Start Color: Your Teal/Blue */}
                  <Stop offset="0%" stopColor="#0C445B" stopOpacity="0.8" />
                  {/* End Color: Fully Transparent (Fade out) */}
                  <Stop offset="100%" stopColor="#140527" stopOpacity="0" />
                </RadialGradient>
              </Defs>
              <Rect x="0" y="0" width="100" height="100" fill="url(#grad)" />
            </Svg>
          </View>
    
          {/* 3. Page Content */}
          <View style={styles.content}>
            {children}
          </View>
        </LinearGradient>
    );
}
    
    const styles = StyleSheet.create({
      container: {
        flex: 1,
        position: 'relative',
      },
      content: {
        flex: 1,
        zIndex: 2,
      },
      orbContainer: {
        position: 'absolute',
        width: 320,
        height: 320,
        top: 344, 
        left: 65,
        zIndex: 1,
        opacity: 0.75,
      },
    });