import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
  glowColor?: string;
}

export function GlowCard({ 
  children, 
  className = '', 
  style,
  glowColor = '#a855f7' 
}: GlowCardProps) {
  return (
    <View style={[styles.container, style]} className={className}>
      <View style={styles.glowWrapper}>
        <View style={[styles.glow, { shadowColor: glowColor }]} />
      </View>
      <View style={styles.content} className="bg-card rounded-2xl border border-border p-4">
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  glowWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 16,
    overflow: 'hidden',
  },
  glow: {
    flex: 1,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 5,
  },
  content: {
    overflow: 'hidden',
  },
});
