// app/(tabs)/games.tsx
import React from 'react';
import { View, Text } from 'react-native';

export default function GamesScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-text-main text-2xl">Memory Games</Text>
    </View>
  );
}