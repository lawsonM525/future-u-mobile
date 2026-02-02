import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn, FadeInDown, FadeInUp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { api } from '@/services/api';
import { Quest } from '@/types';
import { GlowCard } from '@/components/ui/GlowCard';
import { Button } from '@/components/ui/Button';

export default function QuestsScreen() {
  const [quests, setQuests] = useState<Quest[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showCompleted, setShowCompleted] = useState(false);

  useEffect(() => {
    loadQuests();
  }, []);

  const loadQuests = async () => {
    try {
      const response = await api.getQuests();
      if (response.success && response.data) {
        setQuests(response.data);
      }
    } catch (error) {
      console.error('Error loading quests:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadQuests();
    setIsRefreshing(false);
  };

  const handleCompleteQuest = async (quest: Quest) => {
    const newStatus = quest.status === 'completed' ? 'pending' : 'completed';
    
    // Optimistic update
    setQuests(prev => prev.map(q => 
      q.id === quest.id ? { ...q, status: newStatus } : q
    ));

    try {
      await api.updateQuest(quest.id, { status: newStatus });
    } catch (error) {
      // Revert on error
      setQuests(prev => prev.map(q => 
        q.id === quest.id ? { ...q, status: quest.status } : q
      ));
      Alert.alert('Error', 'Failed to update quest');
    }
  };

  const pendingQuests = quests.filter(q => q.status === 'pending');
  const completedQuests = quests.filter(q => q.status === 'completed');
  
  const totalXP = quests
    .filter(q => q.status === 'completed')
    .reduce((sum, q) => sum + (q.xpReward || 0), 0);

  if (isLoading) {
    return (
      <View className="flex-1 bg-night items-center justify-center">
        <Text className="text-foreground text-lg">Loading quests...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-night">
      <StatusBar style="light" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor="#a855f7"
          />
        }
      >
        {/* Header */}
        <Animated.View 
          entering={FadeInDown.duration(600)}
          className="px-6 pt-16 pb-4"
        >
          <Text className="text-3xl font-bold text-foreground">
            Daily Quests ⚡
          </Text>
          <Text className="text-muted-foreground text-base mt-1">
            Complete quests to build towards your goals
          </Text>
        </Animated.View>

        {/* XP Progress Card */}
        <Animated.View 
          entering={FadeIn.delay(200).duration(600)}
          className="px-6 mb-6"
        >
          <GlowCard glowColor="#22c55e">
            <View className="p-4">
              <View className="flex-row items-center justify-between mb-3">
                <View>
                  <Text className="text-muted-foreground text-sm">Total XP Earned</Text>
                  <Text className="text-3xl font-bold text-foreground">{totalXP} XP</Text>
                </View>
                <View className="w-16 h-16 rounded-full bg-green-500/20 items-center justify-center">
                  <Text className="text-3xl">⚡</Text>
                </View>
              </View>
              
              {/* Progress bar */}
              <View className="h-2 bg-border rounded-full overflow-hidden">
                <View 
                  className="h-full bg-green-500 rounded-full"
                  style={{ width: `${Math.min((totalXP % 1000) / 10, 100)}%` }}
                />
              </View>
              <Text className="text-muted text-xs mt-1">
                {1000 - (totalXP % 1000)} XP to next level
              </Text>
            </View>
          </GlowCard>
        </Animated.View>

        {/* Today's Quests */}
        <Animated.View 
          entering={FadeIn.delay(300).duration(600)}
          className="px-6 mb-4"
        >
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-semibold text-foreground">
              Today's Quests ({pendingQuests.length})
            </Text>
          </View>

          {pendingQuests.length > 0 ? (
            pendingQuests.map((quest, index) => (
              <QuestCard 
                key={quest.id}
                quest={quest}
                index={index}
                onComplete={() => handleCompleteQuest(quest)}
              />
            ))
          ) : (
            <GlowCard>
              <View className="p-6 items-center">
                <Text className="text-4xl mb-3">🎉</Text>
                <Text className="text-foreground font-semibold text-center">
                  All quests completed!
                </Text>
                <Text className="text-muted-foreground text-sm text-center mt-1">
                  Check back tomorrow for new quests
                </Text>
              </View>
            </GlowCard>
          )}
        </Animated.View>

        {/* Completed Quests */}
        {completedQuests.length > 0 && (
          <Animated.View 
            entering={FadeIn.delay(400).duration(600)}
            className="px-6"
          >
            <TouchableOpacity 
              onPress={() => setShowCompleted(!showCompleted)}
              className="flex-row items-center justify-between mb-4"
            >
              <Text className="text-lg font-semibold text-foreground">
                Completed ({completedQuests.length})
              </Text>
              <Ionicons 
                name={showCompleted ? 'chevron-up' : 'chevron-down'} 
                size={20} 
                color="#71717a" 
              />
            </TouchableOpacity>

            {showCompleted && completedQuests.map((quest, index) => (
              <QuestCard 
                key={quest.id}
                quest={quest}
                index={index}
                onComplete={() => handleCompleteQuest(quest)}
              />
            ))}
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

function QuestCard({ quest, index, onComplete }: {
  quest: Quest;
  index: number;
  onComplete: () => void;
}) {
  const isCompleted = quest.status === 'completed';
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.95, {}, () => {
      scale.value = withSpring(1);
    });
    onComplete();
  };

  return (
    <Animated.View 
      entering={FadeInUp.delay(index * 50).duration(400)}
      style={animatedStyle}
    >
      <GlowCard className="mb-3" glowColor={isCompleted ? '#22c55e' : '#a855f7'}>
        <TouchableOpacity 
          onPress={handlePress}
          activeOpacity={0.7}
          className="p-4"
        >
          <View className="flex-row items-start">
            {/* Checkbox */}
            <TouchableOpacity
              onPress={handlePress}
              className={`w-7 h-7 rounded-lg border-2 items-center justify-center mr-3 ${
                isCompleted 
                  ? 'bg-green-500 border-green-500' 
                  : 'border-accent'
              }`}
            >
              {isCompleted && (
                <Ionicons name="checkmark" size={16} color="#ffffff" />
              )}
            </TouchableOpacity>

            {/* Content */}
            <View className="flex-1">
              <Text 
                className={`font-semibold text-base mb-1 ${
                  isCompleted ? 'text-muted-foreground line-through' : 'text-foreground'
                }`}
              >
                {quest.title}
              </Text>
              
              {quest.description && (
                <Text className="text-muted-foreground text-sm mb-2">
                  {quest.description}
                </Text>
              )}

              <View className="flex-row items-center">
                {quest.xpReward && (
                  <View className="flex-row items-center bg-yellow-500/20 px-2 py-1 rounded-full mr-2">
                    <Text className="text-yellow-500 text-xs font-semibold">
                      +{quest.xpReward} XP
                    </Text>
                  </View>
                )}
                
                {quest.resources && quest.resources.length > 0 && (
                  <View className="flex-row items-center bg-blue-500/20 px-2 py-1 rounded-full">
                    <Ionicons name="link" size={12} color="#3b82f6" />
                    <Text className="text-blue-500 text-xs font-medium ml-1">
                      {quest.resources.length} resource{quest.resources.length > 1 ? 's' : ''}
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </GlowCard>
    </Animated.View>
  );
}
