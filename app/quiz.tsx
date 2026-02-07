import React from 'react';
import { View, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { router } from 'expo-router';
import { Button } from '@/components/ui/Button';

export default function QuizScreen() {
  return (
    <View className="flex-1 bg-night items-center justify-center px-6">
      <StatusBar style="light" />
      <Text className="text-3xl font-bold text-foreground mb-3">Quiz</Text>
      <Text className="text-muted-foreground text-center mb-8">
        Quiz flow isn’t implemented yet. This placeholder keeps navigation working.
      </Text>
      <Button onPress={() => router.back()} size="md">
        Go Back
      </Button>
    </View>
  );
}
