import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

/**
 * True only when Supabase env vars are present. The app boots without them so the
 * scaffold is runnable; auth/data calls check this flag and fail gracefully.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured && __DEV__) {
  console.warn(
    '[LearnDaan] Supabase env not set. Copy .env.example to .env and fill in ' +
      'EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.',
  );
}

// `createClient` throws on an empty URL, so when env is missing we hand it harmless
// placeholders. `isSupabaseConfigured` stays false, so auth/data paths never actually
// call out — this is what lets the app boot (and statically prerender) without env set.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      // Web uses localStorage by default; native persists the session via AsyncStorage.
      storage: Platform.OS === 'web' ? undefined : AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      // Web completes OAuth via a redirect URL; native handles it manually (see lib/auth).
      detectSessionInUrl: Platform.OS === 'web',
    },
  },
);

// Pause/resume token auto-refresh with app foreground state (recommended on native).
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') {
      supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });
}
