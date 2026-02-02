import React from 'react';
import { View, Text, TouchableOpacity, Dimensions } from 'react-native';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { TimelineCheckpoint } from '@/types';

const { width } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.35;

interface StrategyCircleProps {
  checkpoint: TimelineCheckpoint;
  index: number;
  isFirst: boolean;
  isLast: boolean;
}

export function StrategyCircle({ checkpoint, index, isFirst, isLast }: StrategyCircleProps) {
  const pulseScale = useSharedValue(1);
  const isCurrentYear = checkpoint.status === 'in-progress';

  React.useEffect(() => {
    if (isCurrentYear) {
      pulseScale.value = withRepeat(
        withTiming(1.05, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    }
  }, [isCurrentYear]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: isCurrentYear ? pulseScale.value : 1 }],
  }));

  const getStatusColor = () => {
    switch (checkpoint.status) {
      case 'completed':
        return '#22c55e';
      case 'in-progress':
        return '#a855f7';
      default:
        return '#3f3f46';
    }
  };

  const getStatusEmoji = () => {
    switch (checkpoint.status) {
      case 'completed':
        return '✓';
      case 'in-progress':
        return '🔥';
      default:
        return '○';
    }
  };

  return (
    <Animated.View 
      entering={FadeIn.delay(index * 100).duration(500)}
      style={{ marginRight: isLast ? 0 : 16 }}
    >
      <TouchableOpacity activeOpacity={0.8}>
        <Animated.View 
          style={[
            {
              width: CIRCLE_SIZE,
              height: CIRCLE_SIZE,
              borderRadius: CIRCLE_SIZE / 2,
              borderWidth: 3,
              borderColor: getStatusColor(),
              backgroundColor: `${getStatusColor()}20`,
              alignItems: 'center',
              justifyContent: 'center',
              padding: 12,
            },
            pulseStyle,
          ]}
        >
          {/* Year Badge */}
          <View 
            style={{
              position: 'absolute',
              top: -8,
              backgroundColor: getStatusColor(),
              paddingHorizontal: 12,
              paddingVertical: 4,
              borderRadius: 12,
            }}
          >
            <Text style={{ color: '#ffffff', fontWeight: '700', fontSize: 12 }}>
              {checkpoint.year}
            </Text>
          </View>

          {/* Status Indicator */}
          <Text style={{ fontSize: 24, marginBottom: 4 }}>
            {getStatusEmoji()}
          </Text>

          {/* Title */}
          <Text 
            numberOfLines={2}
            style={{ 
              color: '#fafafa', 
              fontWeight: '600', 
              fontSize: 13,
              textAlign: 'center',
              lineHeight: 18,
            }}
          >
            {checkpoint.title}
          </Text>

          {/* Milestones count */}
          {checkpoint.milestones && checkpoint.milestones.length > 0 && (
            <View 
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 6,
                backgroundColor: 'rgba(255,255,255,0.1)',
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 10,
              }}
            >
              <Text style={{ color: '#a1a1aa', fontSize: 10 }}>
                {checkpoint.milestones.length} milestones
              </Text>
            </View>
          )}
        </Animated.View>

        {/* Connector Line */}
        {!isLast && (
          <View 
            style={{
              position: 'absolute',
              right: -16,
              top: CIRCLE_SIZE / 2 - 1,
              width: 16,
              height: 2,
              backgroundColor: '#3f3f46',
            }}
          />
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}
