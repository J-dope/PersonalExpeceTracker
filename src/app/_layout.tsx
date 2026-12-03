import React, { Suspense } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import { initDatabase } from '../db/database';

export default function RootLayout() {
  return (
    <Suspense
      fallback={
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" />
        </View>
      }
    >
      <SQLiteProvider
        databaseName="expenses.db"
        onInit={initDatabase}
        useSuspense
      >
        <Stack>
          <Stack.Screen name="index" options={{ title: 'Expense Tracker' }} />
        </Stack>
      </SQLiteProvider>
    </Suspense>
  );
}