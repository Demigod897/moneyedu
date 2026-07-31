import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { colors } from '@/theme/tokens';

const DETAILS = ['📍 Mode: Supervised centre', '📅 Sat 4-5pm', '🧒 20 children, ages 8-12', '⏳ 6-week commitment'];
const REQUIREMENTS = [
  'Identity & background verification',
  'Child-protection code of conduct',
  'NGO confirmation call',
];

/**
 * Opportunity Detail (LearnDaan v2). The Safeguarding Requirements card is the most detailed on
 * the screen, on purpose — designed to be read, not skipped. "Never one-on-one, never
 * unsupervised" is stated here (and again on the Gate + Code of Conduct).
 */
export default function OpportunityScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerClassName="pb-4" showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['#0C463F', '#0E544B'] as const}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ height: 180, justifyContent: 'flex-end' }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            onPress={() => router.back()}
            hitSlop={8}
            style={{ position: 'absolute', top: insets.top + 8, left: 16 }}
            className="h-9 w-9 items-center justify-center rounded-pill bg-white/20 active:opacity-80"
          >
            <Icon name="chevron-left" size={24} color="#FFFFFF" />
          </Pressable>
          <Text className="px-screen pb-4 font-inter-extrabold text-heading text-white">
            Weekly Art Class · Pratham Learning Centre
          </Text>
        </LinearGradient>

        <View className="px-screen pt-4">
          {/* NGO */}
          <View className="flex-row items-center gap-3 rounded-card border border-border bg-surface p-3">
            <View className="h-8 w-8 items-center justify-center rounded-button bg-teal-soft">
              <Text className="font-inter-extrabold text-primary text-label">
                PEF
              </Text>
            </View>
            <View className="flex-1">
              <Text className="font-inter-bold text-caption text-text-primary">
                Pratham Education Foundation
              </Text>
              <View className="mt-1 flex-row items-center gap-1 self-start rounded-pill bg-success/10 px-2 py-1">
                <Icon name="verified" size={10} color={colors.success} />
                <Text className="font-inter-bold text-success text-label">
                  Verified NGO · 80G
                </Text>
              </View>
            </View>
          </View>

          {/* Key details */}
          <View className="mt-4 flex-row flex-wrap gap-3">
            {DETAILS.map((d) => (
              <Text
                key={d}
                className="min-w-[47%] flex-1 rounded-card border border-border bg-surface p-3 font-inter-medium text-label text-text-primary"
              >
                {d}
              </Text>
            ))}
          </View>

          {/* What you'll do */}
          <Text className="mt-section font-inter-bold text-section text-text-primary">
            What you&apos;ll do
          </Text>
          <Text className="mt-2 font-inter text-caption text-text-secondary">
            Lead a simple weekly art activity in person. The NGO&apos;s teacher is present the entire
            time and manages the children. You bring creativity; they handle everything else.
          </Text>

          {/* Safeguarding requirements — amber, prominent, read-not-skipped */}
          <View
            className="mt-4 rounded-card border border-border bg-surface p-card"
            style={{ borderWidth: 1.5, borderColor: colors.accent }}
          >
            <View className="flex-row items-center gap-2">
              <Icon name="shield" size={18} color="#B45309" />
              <Text className="font-inter-bold text-caption text-text-primary">
                Before your first session you&apos;ll complete:
              </Text>
            </View>
            <View className="mt-3 gap-2">
              {REQUIREMENTS.map((r) => (
                <View key={r} className="flex-row items-center gap-2">
                  <Icon name="check" size={14} color={colors.primary} />
                  <Text className="font-inter text-caption text-text-primary">{r}</Text>
                </View>
              ))}
            </View>
            <Text className="mt-3 font-inter-bold text-caption text-text-primary">
              You&apos;ll always teach alongside NGO staff. Never one-on-one. Never unsupervised.
            </Text>
          </View>

          <Text className="mt-4 font-inter text-label" style={{ color: '#B45309', lineHeight: 18 }}>
            Please only apply if you can attend all 6 sessions. Consistency matters deeply for
            children.
          </Text>
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} className="border-t border-border bg-background">
        <View className="px-screen py-3">
          <Button label="Apply to volunteer" onPress={() => router.push('/safeguard')} />
        </View>
      </SafeAreaView>
    </View>
  );
}
