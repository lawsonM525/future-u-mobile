import React, { useState } from 'react';
import { View, Text, TextInput, Alert, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/Button';
import { GlowCard } from '@/components/ui/GlowCard';
import { Ionicons } from '@expo/vector-icons';

export default function SignUpScreen() {
  const { signIn } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleSignUp = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      await signIn('mock-token-new-user', {
        id: 'new-user-123',
        email: 'newuser@future-u.app',
        name: 'New User',
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to sign up with Google');
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignUp = async () => {
    if (!name || !email) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      await signIn('mock-token-email-signup', {
        id: 'new-user-email-123',
        email: email,
        name: name,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to sign up');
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
              Create your account
            </Text>
            <Text className="text-muted-foreground text-base mt-2">
              Start designing your dream career today
            </Text>
          </Animated.View>

          {/* Google Sign Up */}
          <Animated.View entering={FadeIn.delay(200).duration(600)}>
            <GlowCard className="mb-6">
              <TouchableOpacity 
                onPress={handleGoogleSignUp}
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

          {/* Email Sign Up Form */}
          <Animated.View entering={FadeIn.delay(400).duration(600)}>
            <Text className="text-foreground font-medium mb-2">Name</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Your name"
              placeholderTextColor="#71717a"
              autoCapitalize="words"
              autoComplete="name"
              className="bg-card border border-border rounded-xl px-4 py-4 text-foreground text-base mb-4"
            />

            <Text className="text-foreground font-medium mb-2">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              placeholderTextColor="#71717a"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              className="bg-card border border-border rounded-xl px-4 py-4 text-foreground text-base mb-6"
            />
            
            <Button 
              onPress={handleEmailSignUp}
              loading={loading}
              size="lg"
              style={{ width: '100%' }}
            >
              Create Account
            </Button>
          </Animated.View>

          {/* Sign in link */}
          <Animated.View 
            entering={FadeIn.delay(500).duration(600)}
            className="flex-row justify-center mt-8"
          >
            <Text className="text-muted-foreground">
              Already have an account?{' '}
            </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/signin')}>
              <Text className="text-accent font-semibold">Sign in</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Terms */}
          <Animated.View 
            entering={FadeIn.delay(600).duration(600)}
            className="mt-8 mb-8"
          >
            <Text className="text-muted text-xs text-center">
              By creating an account, you agree to our Terms of Service and Privacy Policy
            </Text>
          </Animated.View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
