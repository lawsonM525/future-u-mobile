import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { api } from '@/services/api';
import { Quest } from '@/types';
import { GlowCard } from '@/components/ui/GlowCard';

export function DailyQuestCard() {
  const [quests, setQuests] = useState<Quest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadQuests();
  }, []);

  const loadQuests = async () => {
    try {
      const response = await api.getQuests();
      if (response.success && response.data) {
        // Get only pending quests, max 3
        const pending = response.data
          .filter(q => q.status === 'pending')
          .slice(0, 3);
        setQuests(pending);
      }
    } catch (error) {
      console.error('Error loading quests:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteQuest = async (quest: Quest) => {
    // Optimistic update
    setQuests(prev => prev.filter(q => q.id !== quest.id));
    
    try {
      await api.updateQuest(quest.id, { status: 'completed' });
    } catch (error) {
      // Revert on error
      setQuests(prev => [...prev, quest]);
    }
  };

  if (isLoading) {
    return (
      <GlowCard>
        <View className="p-6 items-center">
          <Text className="text-muted-foreground">Loading quests...</Text>
        </View>
      </GlowCard>
    );
  }

  if (quests.length === 0) {
    return (
      <GlowCard glowColor="#22c55e">
        <View className="p-6 items-center">
          <Text className="text-3xl mb-2">🎉</Text>
          <Text className="text-foreground font-semibold text-center">
            All caught up!
          </Text>
          <Text className="text-muted-foreground text-sm text-center mt-1">
            No pending quests. Check back tomorrow!
          </Text>
        </View>
      </GlowCard>
    );
  }

  return (
    <GlowCard>
      <View className="p-4">
        {quests.map((quest, index) => (
          <View key={quest.id}>
            <TouchableOpacity 
              className="flex-row items-center py-3"
              onPress={() => handleCompleteQuest(quest)}
              activeOpacity={0.7}
            >
              {/* Checkbox */}
              <View 
                className="w-6 h-6 rounded-lg border-2 border-accent items-center justify-center mr-3"
              />

              {/* Content */}
              <View className="flex-1">
                <Text className="text-foreground font-medium text-sm" numberOfLines={1}>
                  {quest.title}
                </Text>
                {quest.xpReward && (
                  <Text className="text-yellow-500 text-xs">
                    +{quest.xpReward} XP
                  </Text>
                )}
              </View>

              {/* Arrow */}
              <Ionicons name="chevron-forward" size={16} color="#71717a" />
            </TouchableOpacity>

            {/* Divider */}
            {index < quests.length - 1 && (
              <View className="h-px bg-border" />
            )}
          </View>
        ))}

        {/* View All Button */}
        <TouchableOpacity 
          onPress={() => router.push('/(tabs)/quests')}
          className="flex-row items-center justify-center py-3 mt-2 bg-card rounded-lg"
          activeOpacity={0.7}
        >
          <Text className="text-accent font-medium text-sm mr-1">
            View All Quests
          </Text>
          <Ionicons name="arrow-forward" size={14} color="#a855f7" />
        </TouchableOpacity>
      </View>
    </GlowCard>
  );
}
