import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { activeCampaign, campaignFraction, inr } from '@/data/campaigns';
import { CLIPS } from '@/data/clips';
import { colors } from '@/theme/tokens';

// Placeholder live-activity ticker (aggregate ₹ additions, no per-user claims that expose PII).
const ACTIVITY = ['Arjun S. just added ₹20', 'Priya M. added ₹25'];

/**
 * Campaign Detail (LearnDaan v2) — reached from the Home campaign bar. Cash-goal variant.
 *
 * LEGAL (CLAUDE.md): sponsor acknowledgement is TEXT-ONLY (no logo banner — GST); NGO named
 * with a verified badge + public-ledger link; ₹ figures are collective/auditable.
 */
export default function CampaignScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const c = activeCampaign;
  const pct = Math.round(campaignFraction(c) * 100);
  const clips = CLIPS.slice(0, 3);
  const openClip = (id: string) => router.push({ pathname: '/clip/[id]', params: { id } });

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView contentContainerClassName="pb-4" showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <LinearGradient
          colors={['#0F766E', '#0C5F58'] as const}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ height: 200, justifyContent: 'flex-end' }}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            onPress={() => router.back()}
            style={{ position: 'absolute', top: insets.top + 8, left: 16 }}
            className="h-9 w-9 items-center justify-center rounded-pill bg-white/20 active:opacity-80"
          >
            <Icon name="chevron-left" size={24} color="#FFFFFF" />
          </Pressable>
          <View className="px-screen pb-6">
            <View className="flex-row items-center gap-2">
              <Text
                className="rounded-button bg-white/20 px-2 py-1 font-inter-bold text-white text-label"
              >
                SCALER
              </Text>
              <Text className="text-white/70">×</Text>
              <Text
                className="rounded-button bg-white/20 px-2 py-1 font-inter-bold text-white text-label"
              >
                PRATHAM
              </Text>
            </View>
            <Text className="mt-3 font-inter-extrabold text-heading text-white">{c.title}</Text>
          </View>
        </LinearGradient>

        {/* Progress card (overlapping) */}
        <View className="mx-screen -mt-6 rounded-card border border-border bg-surface p-card shadow-sm">
          <View className="h-3.5 w-full overflow-hidden rounded-progress bg-muted">
            <View className="h-full rounded-progress bg-accent" style={{ width: `${pct}%` }} />
          </View>
          <View className="mt-3 flex-row items-baseline justify-between">
            <Text className="font-inter-extrabold text-section text-text-primary">
              {inr(c.raised)}{' '}
              <Text className="font-inter-medium text-caption text-text-secondary">
                of {inr(c.goal)}
              </Text>
            </Text>
            <Text
              className="rounded-pill bg-teal-soft px-3 py-1 font-inter-bold text-primary text-caption"
            >
              {pct}%
            </Text>
          </View>
          <Text className="mt-2 font-inter text-label text-text-secondary">
            {c.learners.toLocaleString('en-IN')} learners · {c.clipsWatched.toLocaleString('en-IN')}{' '}
            clips watched · {c.daysRunning} days running
          </Text>
        </View>

        {/* Sponsor — text-only (GST) */}
        <View className="mx-screen mt-4 items-center rounded-card bg-muted p-3">
          <Text className="text-center font-inter text-caption text-text-secondary">
            {c.sponsorLine}
          </Text>
        </View>

        {/* NGO */}
        <View className="mx-screen mt-4 rounded-card border border-border bg-surface p-card">
          <View className="flex-row items-center gap-3">
            <View className="h-8 w-8 items-center justify-center rounded-button bg-teal-soft">
              <Text className="font-inter-extrabold text-primary text-label">
                PEF
              </Text>
            </View>
            <Text className="flex-1 font-inter-semibold text-caption text-text-primary">
              {c.ngoName}
            </Text>
            <Icon name="verified" size={16} color={colors.success} />
          </View>
          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/transparency')}
            className="mt-3 active:opacity-60"
          >
            <Text className="font-inter-semibold text-label text-cta">Public donation ledger →</Text>
          </Pressable>
        </View>

        {/* Clips in this campaign */}
        <View className="mx-screen mt-section">
          <Text className="mb-3 font-inter-bold text-section text-text-primary">
            Clips in this campaign
          </Text>
          <View className="gap-3">
            {clips.map((clip) => (
              <Pressable
                key={clip.id}
                accessibilityRole="button"
                accessibilityLabel={`Watch ${clip.title}`}
                onPress={() => openClip(clip.id)}
                className="flex-row items-center gap-3 rounded-card border border-border bg-surface p-3 active:opacity-90"
              >
                <View className="h-8 w-8 items-center justify-center rounded-pill bg-teal-soft">
                  <Icon name="play-arrow" size={18} color={colors.primary} />
                </View>
                <Text
                  numberOfLines={1}
                  className="flex-1 font-inter-medium text-caption text-text-primary"
                >
                  {clip.title}
                </Text>
                <Icon name="chevron-right" size={20} color={colors.textSecondary} />
              </Pressable>
            ))}
          </View>
        </View>

        {/* Live activity ticker */}
        <Text className="mx-screen mt-4 font-inter text-label text-text-secondary">
          {ACTIVITY.join(' · ')}
        </Text>
      </ScrollView>

      {/* Sticky CTA */}
      <SafeAreaView edges={['bottom']} className="border-t border-border bg-background">
        <View className="px-screen py-3">
          <Button
            label="Watch a clip from this campaign"
            onPress={() => openClip(clips[0].id)}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
