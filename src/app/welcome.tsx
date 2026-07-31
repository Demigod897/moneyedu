import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { colors } from '@/theme/tokens';

/**
 * Welcome / Splash (LearnDaan v2, v2-a screen 1) — the onboarding entry. Wordmark with amber
 * "Daan", tagline, and a "How does it work?" link kept visible below the primary CTA. Trust
 * line ("Funded by CSR partners · Verified NGOs") before signup.
 */
export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
        {/* Illustration */}
        <LinearGradient
          colors={['#CCE9E5', '#F0FDFA'] as const}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ height: '45%', alignItems: 'center', justifyContent: 'center' }}
        >
          <View style={{ width: 280, height: 200 }}>
            <View
              style={{
                position: 'absolute',
                left: 24,
                top: 30,
                width: 76,
                height: 150,
                borderRadius: 16,
                backgroundColor: '#FFFFFF',
                borderWidth: 3,
                borderColor: colors.primary,
              }}
            />
            <View style={{ position: 'absolute', left: 108, top: 78, flexDirection: 'row', gap: 6 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <View
                  key={i}
                  style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: colors.accent }}
                />
              ))}
            </View>
            <View
              style={{
                position: 'absolute',
                right: 24,
                top: 48,
                width: 88,
                height: 110,
                borderRadius: 14,
                backgroundColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="menu-book" size={44} color="#FFFFFF" />
            </View>
          </View>
        </LinearGradient>

        <View className="flex-1 px-screen pt-6">
          <Text
            className="text-center font-inter-extrabold text-text-primary text-heading"
          >
            Learn<Text className="text-accent">Daan</Text>
          </Text>
          <Text className="mt-2 text-center font-inter text-body text-text-secondary">
            Learn free. Give real.
          </Text>
          <Text className="mt-3 text-center font-inter text-caption text-text-secondary">
            Every clip you watch funds a child&apos;s education. Costs you nothing.
          </Text>

          <View className="mt-6">
            <Button label="Start Learning & Giving" onPress={() => router.push('/phone-otp')} />
          </View>
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/transparency')}
            className="mt-4 items-center py-1 active:opacity-60"
          >
            <Text className="font-inter-semibold text-caption text-primary underline">
              How does it work?
            </Text>
          </Pressable>

          <View className="mt-auto flex-row items-center justify-center gap-2 pb-2">
            <Icon name="shield" size={13} color={colors.textSecondary} />
            <Text className="font-inter text-label text-text-secondary">
              Funded by CSR partners · Verified NGOs
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}
