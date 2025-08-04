// File: babel.config.js

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Required for NativeWind
      'nativewind/babel',

      // IMPORTANT: Reanimated plugin must be the last plugin listed.
      // This is a requirement of the react-native-reanimated library.
      'react-native-reanimated/plugin',
    ],
  };
};

typescript
// app/(tabs)/_layout.tsx
import React from 'react';
import { Tabs } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function TabLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Tabs tabBar={() => null} // We hide the default tab bar to implement our own swipe navigation
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="games" />
        <Tabs.Screen name="journal" />
      </Tabs>
    </GestureHandlerRootView>
  );
}