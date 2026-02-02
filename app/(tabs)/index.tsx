import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, RefreshControl, Dimensions } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/services/api';
import { TimelineCheckpoint } from '@/types';
import { GlowCard } from '@/components/ui/GlowCard';
import { Button } from '@/components/ui/Button';
import { StrategyCircle } from '@/components/dashboard/StrategyCircle';
import { DailyQuestCard } from '@/components/dashboard/DailyQuestCard';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function StrategyScreen() {
  const { user } = useAuth();
  const [timeline, setTimeline] = useState<TimelineCheckpoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [archetypeTag, setArchetypeTag] = useState<string | null>(null);

  const firstName = user?.name ? user.name.split(' ')[0] : 'there';

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [timelineRes, reportRes] = await Promise.all([
        api.getTimeline(),
        api.getReport(),
      ]);

      if (timelineRes.success && timelineRes.data?.checkpoints) {
        setTimeline(timelineRes.data.checkpoints);
      }

      if (reportRes.success && reportRes.data?.archetypeTag) {
        setArchetypeTag(reportRes.data.archetypeTag);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setIsRefreshing(false);
  };

  const formatTag = (tag: string) =>
    tag
      .split(' ')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

  if (isLoading) {
    return (
      <View className="flex-1 bg-night items-center justify-center">
        <Text className="text-foreground text-lg">Loading your strategy...</Text>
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
          className="px-6 pt-16 pb-6"
        >
          <Text className="text-3xl font-bold text-foreground">
            Welcome back, {firstName} 👋
          </Text>
          {archetypeTag && (
            <Text className="text-muted-foreground text-base mt-1">
              {formatTag(archetypeTag)}
            </Text>
          )}
        </Animated.View>

        {/* Strategy Vision Card */}
        <Animated.View 
          entering={FadeIn.delay(200).duration(600)}
          className="px-6 mb-6"
        >
          <GlowCard>
            <View className="p-2">
              <Text className="text-lg font-semibold text-foreground mb-2">
                Your Strategy
              </Text>
              <Text className="text-muted-foreground text-sm leading-relaxed">
                Your personalized 5-year career roadmap based on your unique strengths, 
                interests, and goals. Each checkpoint represents a milestone on your journey.
              </Text>
            </View>
          </GlowCard>
        </Animated.View>

        {/* Timeline Circles */}
        <Animated.View 
          entering={FadeIn.delay(300).duration(600)}
          className="px-6 mb-6"
        >
          <Text className="text-lg font-semibold text-foreground mb-4">
            Your Timeline
          </Text>
          
          {timeline.length > 0 ? (
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingRight: 24 }}
            >
              {timeline.map((checkpoint, index) => (
                <StrategyCircle 
                  key={checkpoint.id} 
                  checkpoint={checkpoint}
                  index={index}
                  isFirst={index === 0}
                  isLast={index === timeline.length - 1}
                />
              ))}
            </ScrollView>
          ) : (
            <GlowCard>
              <View className="p-6 items-center">
                <Text className="text-4xl mb-4">🎯</Text>
                <Text className="text-foreground font-semibold text-center mb-2">
                  Complete a quiz to get your roadmap
                </Text>
                <Text className="text-muted-foreground text-sm text-center mb-4">
                  Take a career assessment and we'll generate your personalized 5-year strategy.
                </Text>
                <Button 
                  onPress={() => router.push('/quiz')}
                  size="md"
                >
                  Start Quiz
                </Button>
              </View>
            </GlowCard>
          )}
        </Animated.View>

        {/* Daily Quests Preview */}
        <Animated.View 
          entering={FadeIn.delay(400).duration(600)}
          className="px-6"
        >
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-lg font-semibold text-foreground">
              Today's Quests
            </Text>
            <Button 
              variant="ghost" 
              size="sm"
              onPress={() => router.push('/(tabs)/quests')}
            >
              See all
            </Button>
          </View>
          
          <DailyQuestCard />
        </Animated.View>

        {/* Quick Actions */}
        <Animated.View 
          entering={FadeIn.delay(500).duration(600)}
          className="px-6 mt-6"
        >
          <Text className="text-lg font-semibold text-foreground mb-4">
            Quick Actions
          </Text>
          <View className="flex-row gap-3">
            <QuickActionCard 
              emoji="📊" 
              title="View Report" 
              onPress={() => router.push('/report')}
            />
            <QuickActionCard 
              emoji="🎯" 
              title="Set Goal" 
              onPress={() => router.push('/(tabs)/goals')}
            />
            <QuickActionCard 
              emoji="🔄" 
              title="Retake Quiz" 
              onPress={() => router.push('/quiz')}
            />
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function QuickActionCard({ emoji, title, onPress }: { 
  emoji: string; 
  title: string; 
  onPress: () => void;
}) {
  return (
    <GlowCard style={{ flex: 1 }}>
      <Button 
        variant="ghost" 
        onPress={onPress}
        style={{ 
          width: '100%', 
          paddingVertical: 16,
          flexDirection: 'column',
        }}
      >
        <Text className="text-2xl mb-2">{emoji}</Text>
        <Text className="text-foreground text-xs font-medium text-center">
          {title}
        </Text>
      </Button>
    </GlowCard>
  );
}
