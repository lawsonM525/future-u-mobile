import React, { useEffect } from 'react';
import { View, Text, Image, Dimensions } from 'react-native';
import { Link, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { 
  FadeIn, 
  FadeInDown, 
  FadeInUp,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
  const { isAuthenticated, isLoading } = useAuth();
  const glowOpacity = useSharedValue(0.3);

  useEffect(() => {
    // Redirect to dashboard if already authenticated
    if (!isLoading && isAuthenticated) {
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, isLoading]);

  useEffect(() => {
    // Pulsing glow animation
    glowOpacity.value = withRepeat(
      withTiming(0.6, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  if (isLoading) {
    return (
      <View className="flex-1 bg-night items-center justify-center">
        <Text className="text-foreground text-lg">Loading...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-night">
      <StatusBar style="light" />
      
      {/* Background gradient */}
      <LinearGradient
        colors={['#0a0a0f', '#1a1a2e', '#0a0a0f']}
        style={{ position: 'absolute', width, height }}
      />

      {/* Animated glow effect */}
      <Animated.View 
        style={[
          {
            position: 'absolute',
            top: height * 0.2,
            left: width * 0.5 - 150,
            width: 300,
            height: 300,
            borderRadius: 150,
            backgroundColor: '#a855f7',
          },
          glowStyle,
        ]}
      />

      <View className="flex-1 px-6 justify-center items-center">
        {/* Logo/Brand */}
        <Animated.View 
          entering={FadeInDown.delay(200).duration(800)}
          className="items-center mb-12"
        >
          <View className="w-24 h-24 rounded-full bg-accent/20 items-center justify-center mb-6">
            <Text className="text-5xl">🚀</Text>
          </View>
          <Text className="text-4xl font-bold text-foreground text-center">
            Future U
          </Text>
          <Text className="text-muted-foreground text-lg text-center mt-2">
            Design Your Dream Career
          </Text>
        </Animated.View>

        {/* Features */}
        <Animated.View 
          entering={FadeInUp.delay(400).duration(800)}
          className="w-full space-y-4 mb-12"
        >
          <FeatureItem 
            emoji="🎯" 
            title="Career Assessment" 
            description="Discover your unique strengths and ideal career paths"
          />
          <FeatureItem 
            emoji="🗺️" 
            title="5-Year Roadmap" 
            description="AI-powered personalized career strategy"
          />
          <FeatureItem 
            emoji="⚡" 
            title="Daily Quests" 
            description="Actionable steps to reach your goals"
          />
        </Animated.View>

        {/* CTA Buttons */}
        <Animated.View 
          entering={FadeIn.delay(600).duration(800)}
          className="w-full space-y-3"
        >
          <Button 
            onPress={() => router.push('/(auth)/signin')}
            size="lg"
            style={{ width: '100%' }}
          >
            Get Started
          </Button>
          
          <Button 
            onPress={() => router.push('/(auth)/signin')}
            variant="outline"
            size="lg"
            style={{ width: '100%' }}
          >
            I already have an account
          </Button>
        </Animated.View>

        {/* Footer */}
        <Animated.View 
          entering={FadeIn.delay(800).duration(800)}
          className="mt-8"
        >
          <Text className="text-muted text-xs text-center">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}

function FeatureItem({ emoji, title, description }: { 
  emoji: string; 
  title: string; 
  description: string;
}) {
  return (
    <View className="flex-row items-center bg-card/50 rounded-xl p-4 border border-border">
      <Text className="text-3xl mr-4">{emoji}</Text>
      <View className="flex-1">
        <Text className="text-foreground font-semibold text-base">{title}</Text>
        <Text className="text-muted-foreground text-sm">{description}</Text>
      </View>
    </View>
  );
}
