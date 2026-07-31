import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { pickAd } from '@/data/ads';
import { activeCampaign, campaignFraction, inr } from '@/data/campaigns';
import { clipDonation, getClip, getNextClip } from '@/data/clips';
import { colors } from '@/theme/tokens';

/**
 * Donation Unlocked ★ (LearnDaan v2) — the emotional peak, shown after a clip (+ quiz).
 *
 * LEGAL (CLAUDE.md → Financial & Legal + ad rules):
 *   - "queued for {NGO}", never "donated" (batch transfers weekly); never "earned".
 *   - CELEBRATION owns the top; ONE educational-product ad sits clearly BELOW it, labelled
 *     "Sponsored", never implying the advertiser donated.
 *   - "Watch Next Clip" is pinned at the bottom — reachable without scrolling.
 */
export default function CompletionScreen() {
  const { clipId } = useLocalSearchParams<{ clipId: string }>();
  const router = useRouter();

  const clip = getClip(clipId);
  const nextClip = getNextClip(clipId ?? '');
  const donation = clip ? clipDonation(clip) : 20;

  // Rewarded boost is a local demo here; the real +₹5 comes from the Rewarded Ad flow.
  const [boost, setBoost] = useState(0);
  const [boostsLeft, setBoostsLeft] = useState(2);
  const queued = donation + boost;

  const ngoShort = activeCampaign.ngoName.split(' ')[0];
  const campaignPct = Math.round(campaignFraction(activeCampaign) * 100);
  const ad = pickAd((clipId ?? '').length);

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        {/* Close → Home */}
        <View className="flex-row justify-end px-screen pt-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Close"
            hitSlop={8}
            onPress={() => router.replace('/')}
            className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
          >
            <Icon name="close" size={26} color={colors.textSecondary} />
          </Pressable>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerClassName="px-screen pb-4"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Celebration zone (owns the moment) ── */}
          <View className="items-center pt-2">
            <View className="h-16 w-16 items-center justify-center rounded-pill bg-success">
              <Icon name="check" size={34} color="#FFFFFF" />
            </View>
            <Text className="mt-4 font-inter-extrabold text-heading text-text-primary">
              Donation Unlocked!
            </Text>
            <Text className="mt-2 font-inter-semibold text-section text-text-primary">
              <Text className="font-inter-bold text-accent">{inr(queued)}</Text> queued for{' '}
              {ngoShort}
            </Text>

            {/* mini campaign bar ticking up */}
            <View className="mt-4 w-full">
              <View className="h-2 w-full overflow-hidden rounded-progress bg-muted">
                <View
                  className="h-full rounded-progress bg-accent"
                  style={{ width: `${campaignPct}%` }}
                />
              </View>
              <Text className="mt-2 text-center font-inter text-label text-text-secondary">
                Campaign now {campaignPct}% — you moved it!
              </Text>
            </View>

            <Pressable
              accessibilityRole="link"
              hitSlop={6}
              onPress={() => router.push('/transparency')}
              className="mt-2 flex-row items-center gap-1"
            >
              <Text className="font-inter-medium text-label text-cta">When does it transfer?</Text>
              <Icon name="info-outline" size={13} color={colors.cta} />
            </Pressable>
          </View>

          {/* divider */}
          <View className="my-6 h-px w-full bg-border" />

          {/* ── Ad zone (clearly separated, labelled) ── */}
          <Text className="font-inter-bold text-label uppercase tracking-wide text-text-secondary">
            Sponsored
          </Text>
          <View className="mt-2 flex-row items-center gap-3 rounded-card border border-border bg-surface p-3">
            <View className="h-20 w-20 items-center justify-center rounded-button bg-muted">
              <Icon name={ad.icon} size={30} color={colors.textSecondary} />
            </View>
            <View className="flex-1">
              <Text className="font-inter-medium text-label text-text-secondary">{ad.brand}</Text>
              <Text numberOfLines={2} className="mt-1 font-inter-semibold text-caption text-text-primary">
                {ad.title}
              </Text>
              <View className="mt-2 flex-row items-center justify-between">
                <Text className="font-inter-bold text-caption text-text-primary">{ad.price}</Text>
                <View className="rounded-button border border-cta px-4 py-2">
                  <Text className="font-inter-semibold text-label text-cta">Shop</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Rewarded boost strip (opt-in) */}
          <View className="mt-3 flex-row items-center gap-3 rounded-card border border-amber-line bg-amber-soft p-3">
            <View className="flex-1">
              <Text className="font-inter-medium text-caption text-text-primary">
                Watch a 30-sec ad → we add <Text className="font-inter-bold text-accent">₹5</Text>{' '}
                more
              </Text>
              <Text className="mt-1 font-inter text-label text-text-secondary">
                Boosts left today: {boostsLeft}
              </Text>
            </View>
            {boost > 0 ? (
              <View className="flex-row items-center gap-1 rounded-pill bg-success/15 px-3 py-2">
                <Icon name="check-circle" size={14} color={colors.success} />
                <Text className="font-inter-bold text-success text-caption">
                  Boosted
                </Text>
              </View>
            ) : (
              <Pressable
                accessibilityRole="button"
                disabled={boostsLeft <= 0}
                onPress={() => {
                  setBoost(5);
                  setBoostsLeft((n) => Math.max(0, n - 1));
                }}
                className={`rounded-pill bg-accent px-4 py-2 ${boostsLeft <= 0 ? 'opacity-50' : 'active:opacity-90'}`}
              >
                <Text className="font-inter-bold text-white text-caption">
                  Boost +₹5
                </Text>
              </Pressable>
            )}
          </View>
        </ScrollView>

        {/* ── Action zone (pinned, always visible) ── */}
        <View className="gap-3 border-t border-border px-screen pb-2 pt-3">
          <Button
            label="Watch Next Clip →"
            onPress={() => router.replace({ pathname: '/clip/[id]', params: { id: nextClip.id } })}
          />
          <Pressable accessibilityRole="button" className="items-center py-1 active:opacity-60">
            <Text className="font-inter-semibold text-caption text-cta">Share your impact</Text>
          </Pressable>
          <Text className="text-center font-inter text-label text-text-secondary">
            🔥 Clip 2 of 3 for today&apos;s streak
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
