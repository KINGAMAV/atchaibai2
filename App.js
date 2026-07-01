import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { THEME } from './src/utils/helpers';

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer 
        theme={{
          dark: true,
          colors: {
            primary: THEME.primary,
            background: THEME.background,
            card: THEME.card,
            text: THEME.text,
            border: THEME.border,
            notification: THEME.accent,
          }
        }}
      >
        <StatusBar barStyle="light-content" backgroundColor={THEME.background} />
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
