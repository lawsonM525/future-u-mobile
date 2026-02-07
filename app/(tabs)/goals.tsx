import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn, FadeInDown, FadeInUp } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { api } from '@/services/api';
import { Goal } from '@/types';
import { GlowCard } from '@/components/ui/GlowCard';
import { Button } from '@/components/ui/Button';

const CATEGORIES = {
  career: { emoji: '💼', color: '#a855f7' },
  education: { emoji: '📚', color: '#3b82f6' },
  personal: { emoji: '🌱', color: '#22c55e' },
  financial: { emoji: '💰', color: '#eab308' },
  health: { emoji: '💪', color: '#ef4444' },
};

export default function GoalsScreen() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filter, setFilter] = useState<string | null>(null);

  useEffect(() => {
    loadGoals();
  }, []);

  const loadGoals = async () => {
    try {
      const response = await api.getGoals();
      if (response.success && response.data) {
        setGoals(response.data);
      }
    } catch (error) {
      console.error('Error loading goals:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadGoals();
    setIsRefreshing(false);
  };

  const filteredGoals = filter 
    ? goals.filter(g => g.category === filter)
    : goals;

  const completedCount = goals.filter(g => g.status === 'completed').length;
  const inProgressCount = goals.filter(g => g.status === 'in-progress').length;
  const notStartedCount = goals.filter(g => g.status === 'not-started').length;

  const handleToggleStatus = async (goal: Goal) => {
    const newStatus =
      goal.status === 'not-started'
        ? 'in-progress'
        : goal.status === 'in-progress'
        ? 'completed'
        : 'in-progress';
    
    // Optimistic update
    setGoals(prev => prev.map(g => 
      g.id === goal.id ? { ...g, status: newStatus } : g
    ));

    try {
      await api.updateGoal(goal.id, { status: newStatus });
    } catch (error) {
      // Revert on error
      setGoals(prev => prev.map(g => 
        g.id === goal.id ? { ...g, status: goal.status } : g
      ));
      Alert.alert('Error', 'Failed to update goal');
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 bg-night items-center justify-center">
        <Text className="text-foreground text-lg">Loading goals...</Text>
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
            Your Goals
          </Text>
          <Text className="text-muted-foreground text-base mt-1">
            Track your progress towards your dream career
          </Text>
        </Animated.View>

        {/* Stats */}
        <Animated.View 
          entering={FadeIn.delay(200).duration(600)}
          className="px-6 mb-6"
        >
          <View className="flex-row gap-3">
            <GlowCard style={{ flex: 1 }}>
              <View className="items-center py-4">
                <Text className="text-3xl font-bold text-accent">{completedCount}</Text>
                <Text className="text-muted-foreground text-sm">Completed</Text>
              </View>
            </GlowCard>
            <GlowCard style={{ flex: 1 }}>
              <View className="items-center py-4">
                <Text className="text-3xl font-bold text-foreground">{inProgressCount}</Text>
                <Text className="text-muted-foreground text-sm">In Progress</Text>
              </View>
            </GlowCard>
            <GlowCard style={{ flex: 1 }}>
              <View className="items-center py-4">
                <Text className="text-3xl font-bold text-foreground">{notStartedCount}</Text>
                <Text className="text-muted-foreground text-sm">Not Started</Text>
              </View>
            </GlowCard>
          </View>
        </Animated.View>

        {/* Category Filter */}
        <Animated.View 
          entering={FadeIn.delay(300).duration(600)}
          className="px-6 mb-4"
        >
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 8 }}
          >
            <FilterChip 
              label="All" 
              active={filter === null}
              onPress={() => setFilter(null)}
            />
            {Object.entries(CATEGORIES).map(([key, { emoji }]) => (
              <FilterChip 
                key={key}
                label={`${emoji} ${key.charAt(0).toUpperCase() + key.slice(1)}`}
                active={filter === key}
                onPress={() => setFilter(filter === key ? null : key)}
              />
            ))}
          </ScrollView>
        </Animated.View>

        {/* Goals List */}
        <Animated.View 
          entering={FadeIn.delay(400).duration(600)}
          className="px-6"
        >
          {filteredGoals.length > 0 ? (
            filteredGoals.map((goal, index) => (
              <GoalCard 
                key={goal.id} 
                goal={goal}
                index={index}
                onToggle={() => handleToggleStatus(goal)}
              />
            ))
          ) : (
            <GlowCard>
              <View className="p-8 items-center">
                <Text className="text-4xl mb-4">🎯</Text>
                <Text className="text-foreground font-semibold text-center mb-2">
                  No goals yet
                </Text>
                <Text className="text-muted-foreground text-sm text-center mb-4">
                  Start setting goals to track your progress towards your dream career.
                </Text>
                <Button onPress={() => {}}>
                  Add Your First Goal
                </Button>
              </View>
            </GlowCard>
          )}
        </Animated.View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity 
        className="absolute bottom-28 right-6 w-14 h-14 bg-accent rounded-full items-center justify-center"
        style={{
          shadowColor: '#a855f7',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        }}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={28} color="#ffffff" />
      </TouchableOpacity>
    </View>
  );
}

function FilterChip({ label, active, onPress }: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      className={`px-4 py-2 rounded-full border ${
        active 
          ? 'bg-accent border-accent' 
          : 'bg-transparent border-border'
      }`}
      activeOpacity={0.7}
    >
      <Text className={active ? 'text-white font-medium' : 'text-foreground'}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

function GoalCard({ goal, index, onToggle }: { 
  goal: Goal; 
  index: number;
  onToggle: () => void;
}) {
  const category = CATEGORIES[goal.category] || CATEGORIES.personal;
  const isCompleted = goal.status === 'completed';

  return (
    <Animated.View entering={FadeInUp.delay(index * 50).duration(400)}>
      <GlowCard className="mb-3">
        <TouchableOpacity 
          onPress={onToggle}
          activeOpacity={0.7}
          className="flex-row items-start p-4"
        >
          {/* Checkbox */}
          <View 
            className={`w-6 h-6 rounded-full border-2 items-center justify-center mr-3 mt-0.5 ${
              isCompleted ? 'bg-accent border-accent' : 'border-muted'
            }`}
          >
            {isCompleted && (
              <Ionicons name="checkmark" size={14} color="#ffffff" />
            )}
          </View>

          {/* Content */}
          <View className="flex-1">
            <View className="flex-row items-center mb-1">
              <Text className="mr-2">{category.emoji}</Text>
              <Text 
                className={`font-semibold text-base ${
                  isCompleted ? 'text-muted-foreground line-through' : 'text-foreground'
                }`}
              >
                {goal.title}
              </Text>
            </View>
            
            {goal.description && (
              <Text className="text-muted-foreground text-sm mb-2">
                {goal.description}
              </Text>
            )}

            <View className="flex-row items-center">
              <View 
                className="px-2 py-1 rounded-full"
                style={{ backgroundColor: `${category.color}20` }}
              >
                <Text style={{ color: category.color, fontSize: 11, fontWeight: '500' }}>
                  {goal.category}
                </Text>
              </View>
              
              {goal.targetDate && (
                <Text className="text-muted text-xs ml-2">
                  Due: {new Date(goal.targetDate).toLocaleDateString()}
                </Text>
              )}
            </View>
          </View>

          {/* Menu */}
          <TouchableOpacity className="p-1">
            <Ionicons name="ellipsis-vertical" size={18} color="#71717a" />
          </TouchableOpacity>
        </TouchableOpacity>
      </GlowCard>
    </Animated.View>
  );
}
