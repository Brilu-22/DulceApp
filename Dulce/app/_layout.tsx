// File: app/_layout.tsx

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Slot } from 'expo-router';
import '../global.css'; // Import your global styles

export default function RootLayout() {
  // This is the main layout that wraps every page in your app
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Slot />
    </GestureHandlerRootView>
  );
}