import { Stack, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

/**
 * Rewarded Ad Boost — pre-roll confirmation (LearnDaan v2). Opt-in only; the user's base
 * donation is NEVER at risk (CLAUDE.md). "Start Ad" is amber (giving). Capped 3/day elsewhere.
 */
export default function BoostScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <View className="flex-1 items-center justify-center px-screen">
          <Text style={{ fontSize: 24 }}>✨</Text>
          <Text className="mt-3 text-center font-inter-extrabold text-heading text-text-primary">
            30 seconds → <Text className="text-accent">₹5</Text> more for Pratham
          </Text>
          <Text className="mt-3 text-center font-inter text-caption text-text-secondary">
            The ad starts when you&apos;re ready. Leaving early cancels the boost. Your original ₹20
            stays safe.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            className="mt-6 min-h-touch w-full items-center justify-center rounded-button bg-accent active:opacity-90"
          >
            <Text className="font-inter-semibold text-body text-white">Start Ad</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            className="mt-4 py-1 active:opacity-60"
          >
            <Text className="font-inter-semibold text-caption text-text-secondary">Cancel</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
