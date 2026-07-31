import { Stack, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { colors } from '@/theme/tokens';

// Affiliate offer (LearnDaan v2). Real partner name (Scaler) allowed under v2.
const OFFER = {
  partner: 'Scaler',
  clipsDone: 10,
  course: '40% off the full Data Structures & Algorithms course',
  wasPrice: '₹24,000',
  nowPrice: '₹14,400',
  meta: '6 months · certificate · placement support',
  code: 'LEARNDAAN40',
  validDays: 30,
  generatedAlong: '₹200',
  ngoShort: 'Pratham',
};

/**
 * Course Unlock (LearnDaan v2, affiliate) — an earned reward, not an upsell ambush. The
 * commission disclosure is VISIBLE (CLAUDE.md rule 13), and donations are never affected.
 */
export default function CourseUnlockScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <View className="flex-row px-screen pt-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            hitSlop={8}
            onPress={() => router.back()}
            className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
          >
            <Icon name="chevron-left" size={26} color={colors.textSecondary} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerClassName="px-screen pb-6"
          showsVerticalScrollIndicator={false}
        >
          <View className="items-center">
            <View className="h-16 w-16 items-center justify-center rounded-pill bg-amber-soft">
              <Icon name="emoji-events" size={30} color={colors.accent} />
            </View>
            <Text className="mt-3 font-inter-extrabold text-heading text-text-primary">
              You&apos;ve unlocked a reward!
            </Text>
            <Text className="mt-2 text-center font-inter text-caption text-text-secondary">
              {OFFER.clipsDone} {OFFER.partner} clips done. You clearly like their teaching.
            </Text>
          </View>

          {/* Unlock card */}
          <View
            className="mt-6 rounded-card border border-border bg-surface p-card"
            style={{ borderTopWidth: 3, borderTopColor: colors.accent }}
          >
            <Text className="font-inter-bold text-label text-primary">{OFFER.partner}</Text>
            <Text className="mt-2 font-inter-bold text-section text-text-primary">
              {OFFER.course}
            </Text>
            <View className="mt-3 flex-row items-baseline gap-3">
              <Text className="font-inter text-caption text-text-secondary line-through">
                {OFFER.wasPrice}
              </Text>
              <Text className="font-inter-extrabold text-primary text-heading">
                {OFFER.nowPrice}
              </Text>
            </View>
            <Text className="mt-2 font-inter text-label text-text-secondary">{OFFER.meta}</Text>

            <View className="mt-3 flex-row items-center gap-2 self-start rounded-pill border border-dashed border-accent px-4 py-2">
              <Text className="font-inter-bold text-accent" style={{ fontSize: 13, letterSpacing: 1 }}>
                {OFFER.code}
              </Text>
              <Icon name="content-copy" size={14} color={colors.accent} />
            </View>

            <View className="mt-4">
              <Button label={`Claim on ${OFFER.partner} →`} />
            </View>
            <Text className="mt-2 text-center font-inter text-label text-text-secondary">
              Valid for {OFFER.validDays} days
            </Text>
          </View>

          {/* Commission disclosure — visible, not hidden */}
          <Text className="mt-4 text-center font-inter italic text-label text-text-secondary">
            LearnDaan earns a commission if you enrol; it funds our free platform. Your donations are
            never affected.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => router.back()}
            className="mt-4 items-center py-1 active:opacity-60"
          >
            <Text className="font-inter-semibold text-caption text-cta">Not now, back to clips</Text>
          </Pressable>

          {/* Impact tie-in */}
          <View className="mt-4 rounded-card bg-amber-soft p-3">
            <Text className="text-center font-inter text-label text-text-secondary">
              Fun fact: your {OFFER.clipsDone} clips generated{' '}
              <Text className="font-inter-bold text-accent">{OFFER.generatedAlong}</Text> for{' '}
              {OFFER.ngoShort} along the way 💛
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
