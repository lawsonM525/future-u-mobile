import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/services/api';
import { GlowCard } from '@/components/ui/GlowCard';
import { Button } from '@/components/ui/Button';

export default function AccountScreen() {
  const { user, signOut } = useAuth();
  const [archetypeTag, setArchetypeTag] = useState<string | null>(null);

  useEffect(() => {
    loadReportMeta();
  }, []);

  const loadReportMeta = async () => {
    try {
      const res = await api.getReport();
      if (res.success && res.data?.archetypeTag) {
        setArchetypeTag(res.data.archetypeTag);
      }
    } catch (error) {
      console.error('Failed to load archetype:', error);
    }
  };

  const formatTag = (tag: string) =>
    tag
      .split(' ')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: signOut,
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-night">
      <StatusBar style="light" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* Header */}
        <Animated.View 
          entering={FadeInDown.duration(600)}
          className="px-6 pt-16 pb-6"
        >
          <Text className="text-3xl font-bold text-foreground">
            Account
          </Text>
        </Animated.View>

        {/* Profile Card */}
        <Animated.View 
          entering={FadeIn.delay(200).duration(600)}
          className="px-6 mb-6"
        >
          <GlowCard>
            <View className="p-6 items-center">
              {/* Avatar */}
              <View className="w-24 h-24 rounded-full bg-accent/20 items-center justify-center mb-4">
                {user?.image ? (
                  <Image 
                    source={{ uri: user.image }} 
                    className="w-24 h-24 rounded-full"
                  />
                ) : (
                  <Text className="text-4xl">👤</Text>
                )}
              </View>

              {/* Name & Email */}
              <Text className="text-xl font-bold text-foreground text-center">
                {user?.name || 'User'}
              </Text>
              {archetypeTag && (
                <Text className="text-accent text-sm font-medium mt-1">
                  {formatTag(archetypeTag)}
                </Text>
              )}
              <Text className="text-muted-foreground text-sm mt-1">
                {user?.email}
              </Text>

              {/* Actions */}
              <View className="flex-row gap-3 mt-6">
                <Button 
                  variant="outline" 
                  size="sm"
                  onPress={() => {}}
                >
                  Edit Profile
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onPress={() => router.push('/customize-avatar')}
                >
                  Customize Avatar
                </Button>
              </View>
            </View>
          </GlowCard>
        </Animated.View>

        {/* Menu Items */}
        <Animated.View 
          entering={FadeIn.delay(300).duration(600)}
          className="px-6"
        >
          <Text className="text-muted-foreground text-sm font-medium mb-3 uppercase">
            Settings
          </Text>

          <GlowCard className="mb-6">
            <MenuItem 
              icon="notifications-outline"
              label="Notifications"
              onPress={() => {}}
            />
            <MenuItem 
              icon="volume-medium-outline"
              label="Sound"
              onPress={() => {}}
              showDivider
            />
            <MenuItem 
              icon="color-palette-outline"
              label="Appearance"
              onPress={() => {}}
              showDivider
            />
            <MenuItem 
              icon="language-outline"
              label="Language"
              value="English"
              onPress={() => {}}
              showDivider
            />
          </GlowCard>

          <Text className="text-muted-foreground text-sm font-medium mb-3 uppercase">
            Subscription
          </Text>

          <GlowCard className="mb-6">
            <MenuItem 
              icon="card-outline"
              label="Manage Subscription"
              onPress={() => {}}
            />
            <MenuItem 
              icon="gift-outline"
              label="Redeem Code"
              onPress={() => {}}
              showDivider
            />
          </GlowCard>

          <Text className="text-muted-foreground text-sm font-medium mb-3 uppercase">
            Support
          </Text>

          <GlowCard className="mb-6">
            <MenuItem 
              icon="help-circle-outline"
              label="Help Center"
              onPress={() => {}}
            />
            <MenuItem 
              icon="chatbubble-outline"
              label="Send Feedback"
              onPress={() => {}}
              showDivider
            />
            <MenuItem 
              icon="document-text-outline"
              label="Privacy Policy"
              onPress={() => {}}
              showDivider
            />
            <MenuItem 
              icon="document-outline"
              label="Terms of Service"
              onPress={() => {}}
              showDivider
            />
          </GlowCard>

          {/* Sign Out */}
          <Button 
            variant="destructive"
            onPress={handleSignOut}
            style={{ marginBottom: 16 }}
          >
            Sign Out
          </Button>

          {/* App Info */}
          <View className="items-center py-4">
            <Text className="text-muted text-xs">Future U v1.0.0</Text>
            <Text className="text-muted text-xs mt-1">Made with 💜 for dreamers</Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function MenuItem({ 
  icon, 
  label, 
  value, 
  onPress, 
  showDivider = false 
}: {
  icon: string;
  label: string;
  value?: string;
  onPress: () => void;
  showDivider?: boolean;
}) {
  return (
    <>
      <TouchableOpacity 
        onPress={onPress}
        className="flex-row items-center py-4 px-4"
        activeOpacity={0.7}
      >
        <Ionicons 
          name={icon as any} 
          size={22} 
          color="#a855f7" 
          style={{ marginRight: 12 }}
        />
        <Text className="text-foreground text-base flex-1">{label}</Text>
        {value && (
          <Text className="text-muted-foreground text-sm mr-2">{value}</Text>
        )}
        <Ionicons name="chevron-forward" size={18} color="#71717a" />
      </TouchableOpacity>
      {showDivider && <View className="h-px bg-border mx-4" />}
    </>
  );
}
