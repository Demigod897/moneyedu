import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/Icon';
import { Brand } from '@/components/Brand';
import { useAuth } from '@/lib/auth';
import { colors } from '@/theme/tokens';

/** Short, legal-safe value points that explain the model before sign-in. */
const VALUE_POINTS: { icon: IconName; color: string; text: string }[] = [
  { icon: 'play-circle-outline', color: colors.cta, text: 'Watch free educational clips.' },
  {
    icon: 'volunteer-activism',
    color: colors.accent,
    text: 'Your learning helps unlock donations for children’s education.',
  },
  {
    icon: 'verified-user',
    color: colors.success,
    text: 'Funded by companies — you never pay or receive money.',
  },
];

export default function SignInScreen() {
  const router = useRouter();
  const { signInWithGoogle } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onGooglePress = async () => {
    setError(null);
    setLoading(true);
    try {
      await signInWithGoogle();
      // On success the auth listener updates the session and the root guard
      // redirects into the app — no manual navigation needed here.
    } catch (err) {
      // Never surface raw errors (see CLAUDE.md). Log the detail, show a friendly line.
      if (__DEV__) console.warn('[LearnDaan] Google sign-in failed:', err);
      setError('We couldn’t start Google Sign-In. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView style={{ flex: 1 }}>
        <View className="flex-1 justify-between px-screen pb-section pt-section">
          {/* Hero */}
          <View>
            <Brand />
            <Text className="mt-section font-inter-bold text-heading text-text-primary">
              Learn something today, help a child learn too.
            </Text>
            <Text className="mt-2 font-inter text-body text-text-secondary">
              Sign in to start watching and turn your learning into real-world impact.
            </Text>

            {/* Value points */}
            <View className="mt-section">
              {VALUE_POINTS.map((point) => (
                <View key={point.icon} className="mb-4 flex-row items-center">
                  <View className="h-10 w-10 items-center justify-center rounded-pill bg-muted">
                    <Icon name={point.icon} size={22} color={point.color} />
                  </View>
                  <Text className="ml-3 flex-1 font-inter text-body text-text-primary">
                    {point.text}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Actions */}
          <View>
            {error ? (
              <Text className="mb-3 text-center font-inter text-caption text-accent">{error}</Text>
            ) : null}

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ disabled: loading, busy: loading }}
              accessibilityLabel="Continue with Google"
              disabled={loading}
              onPress={onGooglePress}
              className={`min-h-touch flex-row items-center justify-center rounded-button bg-cta px-6 ${
                loading ? 'opacity-50' : 'active:opacity-90'
              }`}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <FontAwesome name="google" size={18} color="#FFFFFF" />
                  <Text className="ml-3 font-inter-semibold text-body text-white">
                    Continue with Google
                  </Text>
                </>
              )}
            </Pressable>

            <Pressable
              accessibilityRole="link"
              onPress={() => router.push('/transparency')}
              className="mt-4 min-h-touch items-center justify-center"
            >
              <Text className="font-inter-medium text-caption text-cta">
                See where donations go
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
