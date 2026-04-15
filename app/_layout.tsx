import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

export default function RootLayout() {
  const [isLoading, setIsLoading] = useState(true);
  const [username, setUsername] = useState<string | null>(null);
  
  const segments = useSegments();
  const router = useRouter();

  // 1. Sprawdzamy pamięć przy starcie
  useEffect(() => {
    const checkUser = async () => {
      try {
        const savedName = await AsyncStorage.getItem('username');
        setUsername(savedName);
      } catch (e) {
        console.error("Błąd odczytu danych", e);
      } finally {
        setIsLoading(false);
      }
    };
    checkUser();
  }, []);

  // 2. Logika przekierowań
  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments === 'setup';

    if (!username && !inAuthGroup) {
      // Brak usera i nie jesteśmy na setupie -> idź do setupu
      router.replace('/setup');
    } else if (username && inAuthGroup) {
      // Jest user, a jesteśmy na setupie -> idź do aplikacji
      router.replace('/(tabs)');
    }
  }, [username, isLoading, segments]);

  // Ekran ładowania (opcjonalny, zapobiega "mignięciu" białego ekranu)
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#7E84A3' }}>
        <ActivityIndicator size="large" color="#A52A2A" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="setup" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}