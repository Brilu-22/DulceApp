// app/(tabs)/index.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export default function BreathingScreen() {
  const [status, setStatus] = useState('Hold');
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onUpdate((event) => {
      // Swipe up for inhale
      if (event.translationY < -50 && status !== 'Inhale') {
        setStatus('Inhale');
        scale.value = withSpring(1.5);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      // Swipe down for exhale
      else if (event.translationY > 50 && status !== 'Exhale') {
        setStatus('Exhale');
        scale.value = withSpring(1);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
    })
    .onEnd(() => {
      setStatus('Hold');
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scale.value }],
    };
  });

  return (
    <View className="flex-1 items-center justify-center bg-background">
      <GestureDetector gesture={panGesture}>
        <View className="flex-1 w-full items-center justify-center">
          <Animated.View
            style={[styles.circle, animatedStyle]}
            className="bg-primary"
          />
          <Text className="text-text-main text-2xl absolute bottom-20">
            {status}
          </Text>
           <Text className="text-text-main text-lg absolute top-40 px-8 text-center">
            Swipe up to inhale, swipe down to exhale.
          </Text>
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    height: 150,
    width: 150,
    borderRadius: 75,
  },
});