import '../global.css';

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  useFonts,
} from '@expo-google-fonts/inter';
import { QueryClientProvider } from '@tanstack/react-query';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Splash } from '@/components/Splash';
import { AuthProvider, useAuth } from '@/lib/auth';
import { queryClient } from '@/lib/queryClient';
import { isSupabaseConfigured } from '@/lib/supabase';
import { colors } from '@/theme/tokens';

/** Top-level route segments reachable without signing in (public, per CLAUDE.md). */
const PUBLIC_SEGMENTS = new Set(['transparency']);

/**
 * Redirects between the app and the sign-in screen based on auth state. The
 * Transparency page stays public, and gating is only enforced when Supabase is
 * actually configured so the scaffold remains fully browsable in dev.
 */
function useProtectedRoute(hasSession: boolean, loading: boolean) {
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading || !isSupabaseConfigured) return;

    const top = segments[0];
    const inAuthGroup = top === '(auth)';
    const isPublic = top != null && PUBLIC_SEGMENTS.has(top);

    if (!hasSession && !inAuthGroup && !isPublic) {
      router.replace('/sign-in');
    } else if (hasSession && inAuthGroup) {
      router.replace('/');
    }
  }, [hasSession, loading, segments, router]);
}

// Keep the splash screen up until fonts are ready so the first paint has correct type.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // Render nothing while fonts load (splash stays visible); fall through on font error.
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <StatusBar style="dark" />
            <RootNavigator />
          </AuthProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

/**
 * Renders the branded splash while the session restores, then the navigator with
 * the auth guard active. Splitting this out keeps the guard hooks inside the tree
 * where AuthProvider, router, and segments are available.
 */
function RootNavigator() {
  const { session, loading } = useAuth();
  useProtectedRoute(Boolean(session), loading);

  if (loading) {
    return <Splash />;
  }

  return (
    <Stack screenOptions={{ contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="clip/[id]"
        options={{ title: 'Clip', headerTintColor: colors.primary }}
      />
      <Stack.Screen
        name="quiz"
        options={{ title: 'Quick check', headerTintColor: colors.primary }}
      />
      <Stack.Screen name="campaign" options={{ headerShown: false }} />
      <Stack.Screen name="interests" options={{ headerShown: false }} />
      <Stack.Screen name="meet-ngo" options={{ headerShown: false }} />
      <Stack.Screen name="donors" options={{ title: 'Top Contributors', headerTintColor: colors.primary }} />
      <Stack.Screen name="course-unlock" options={{ headerShown: false }} />
      <Stack.Screen name="boost" options={{ headerShown: false }} />
      <Stack.Screen name="leaderboard" options={{ headerShown: false }} />
      <Stack.Screen name="volunteer" options={{ headerShown: false }} />
      <Stack.Screen name="opportunities" options={{ headerShown: false }} />
      <Stack.Screen name="opportunity" options={{ headerShown: false }} />
      <Stack.Screen name="safeguard" options={{ headerShown: false }} />
      <Stack.Screen name="welcome" options={{ headerShown: false }} />
      <Stack.Screen name="phone-otp" options={{ headerShown: false }} />
      <Stack.Screen name="completion" options={{ headerShown: false }} />
      <Stack.Screen
        name="transparency"
        options={{ title: 'Transparency', headerTintColor: colors.primary }}
      />
    </Stack>
  );
}
