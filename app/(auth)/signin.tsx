import React, { useState } from 'react';
import { View, Text, TextInput, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import * as AuthSession from 'expo-auth-session';
import * as Google from 'expo-auth-session/providers/google';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { GlowCard } from '@/components/ui/GlowCard';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';

WebBrowser.maybeCompleteAuthSession();

export default function SignInScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  // For demo purposes - in production, you'd configure real Google OAuth
  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      // Simulating OAuth flow for demo
      // In production, integrate with your backend's auth endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock successful sign-in
      await signIn('mock-token-12345', {
        id: 'user-123',
        email: 'demo@future-u.app',
        name: 'Demo User',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in with Google');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignIn = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }

    setLoading(true);
    try {
      // In production, this would trigger a magic link or password flow
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      await signIn('mock-token-email', {
        id: 'user-email-123',
        email: email,
        name: email.split('@')[0],
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to sign in');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-night"
    >
      <StatusBar style="light" />
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 px-6 pt-16">
          {/* Back button */}
          <TouchableOpacity 
            onPress={() => router.back()}
            className="mb-8"
          >
            <Ionicons name="arrow-back" size={28} color="#fafafa" />
          </TouchableOpacity>

          {/* Header */}
          <Animated.View entering={FadeInDown.duration(600)} className="mb-8">
            <Text className="text-3xl font-bold text-foreground">
              Welcome back
            </Text>
            <Text className="text-muted-foreground text-base mt-2">
              Sign in to continue building your future
            </Text>
          </Animated.View>

          {/* Google Sign In */}
          <Animated.View entering={FadeIn.delay(200).duration(600)}>
            <GlowCard className="mb-6">
              <TouchableOpacity 
                onPress={handleGoogleSignIn}
                disabled={loading}
                className="flex-row items-center justify-center py-4"
                activeOpacity={0.7}
              >
                <View className="w-6 h-6 mr-3 items-center justify-center">
                  <Text className="text-xl">G</Text>
                </View>
                <Text className="text-foreground font-semibold text-base">
                  Continue with Google
                </Text>
              </TouchableOpacity>
            </GlowCard>
          </Animated.View>

          {/* Divider */}
          <Animated.View 
            entering={FadeIn.delay(300).duration(600)}
            className="flex-row items-center my-6"
          >
            <View className="flex-1 h-px bg-border" />
            <Text className="text-muted-foreground mx-4">or</Text>
            <View className="flex-1 h-px bg-border" />
          </Animated.View>

          {/* Email Sign In */}
          <Animated.View entering={FadeIn.delay(400).duration(600)}>
            <Text className="text-foreground font-medium mb-2">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor="#71717a"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              className="bg-card border border-border rounded-xl px-4 py-4 text-foreground text-base mb-4"
            />
            
            <Button 
              onPress={handleEmailSignIn}
              loading={loading}
              size="lg"
              style={{ width: '100%' }}
            >
              Continue with Email
            </Button>
          </Animated.View>

          {/* Sign up link */}
          <Animated.View 
            entering={FadeIn.delay(500).duration(600)}
            className="flex-row justify-center mt-8"
          >
            <Text className="text-muted-foreground">
              Don't have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/signup')}>
              <Text className="text-accent font-semibold">Sign up</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
