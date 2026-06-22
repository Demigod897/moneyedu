import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { ClipPlayer } from '@/components/ClipPlayer';
import { ClipCard } from '@/components/ClipCard';
import { Icon } from '@/components/Icon';
import { ProgressBar } from '@/components/ProgressBar';
import { SectionHeading } from '@/components/SectionHeading';
import { getClip, getNextClip } from '@/data/clips';
import { useAuth } from '@/lib/auth';
import { useSaveProgress } from '@/lib/progress';
import { isSupabaseConfigured } from '@/lib/supabase';
import { colors } from '@/theme/tokens';

/**
 * Player screen. A single progress bar tracks the video only (no donation counter, per
 * CLAUDE.md), and finishing auto-advances to the Completion screen. Donation framing is
 * collective ("contributes to this month's donation pool").
 */
export default function ClipScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { session } = useAuth();
  const saveProgress = useSaveProgress();

  const [fraction, setFraction] = useState(0);
  const completedRef = useRef(false);

  const clip = getClip(id);

  const handleComplete = useCallback(() => {
    if (completedRef.current || !clip) return;
    completedRef.current = true;

    // Best-effort progress save — no-op until Supabase is configured and signed in.
    if (isSupabaseConfigured && session) {
      saveProgress.mutate({ clipId: clip.id, progressPct: 100, completed: true });
    }
    router.replace({ pathname: '/completion', params: { clipId: clip.id } });
  }, [clip, session, saveProgress, router]);

  if (!clip) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-screen">
        <Stack.Screen options={{ title: 'Clip' }} />
        <Text className="font-inter-semibold text-section text-text-primary">Clip not found</Text>
        <Text className="mt-2 text-center font-inter text-body text-text-secondary">
          This clip is no longer available. Go back and pick another.
        </Text>
      </View>
    );
  }

  const nextClip = getNextClip(clip.id);
  const pct = Math.round(fraction * 100);

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-screen pb-section pt-stack-md"
      showsVerticalScrollIndicator={false}
    >
      <Stack.Screen options={{ title: clip.title, headerTintColor: colors.primary }} />

      <ClipPlayer clip={clip} onProgress={setFraction} onEnded={handleComplete} />

      {/* Single video progress bar */}
      <View className="mb-section mt-stack-md">
        <ProgressBar fraction={fraction} />
        <View className="mt-1.5 flex-row items-center justify-between">
          <Text className="font-inter text-label text-text-secondary">{pct}% watched</Text>
          <Text className="font-inter text-label text-text-secondary">{clip.durationMin} min</Text>
        </View>
      </View>

      {/* Title + meta */}
      <Text className="font-inter-bold text-heading text-text-primary">{clip.title}</Text>
      <View className="mt-2 flex-row items-center gap-3">
        <View className="flex-row items-center gap-1">
          <Icon name="schedule" size={15} color={colors.textSecondary} />
          <Text className="font-inter text-caption text-text-secondary">{clip.durationMin} min</Text>
        </View>
        <Text className="font-inter text-caption text-text-secondary">{clip.category}</Text>
      </View>

      {/* Collective donation framing — no per-clip amount */}
      <View className="mt-4 flex-row items-center gap-2 rounded-card border border-accent/20 bg-accent/10 p-card">
        <Icon name="volunteer-activism" size={18} color={colors.accent} />
        <Text className="flex-1 font-inter-medium text-caption text-text-primary">
          Completing this clip contributes to this month&apos;s donation pool.
        </Text>
      </View>

      <Text className="mt-4 font-inter text-body text-text-secondary">{clip.description}</Text>

      {/* Up next — supports the core loop (watch a second clip) */}
      <View className="mt-section">
        <SectionHeading title="Up Next" />
        <View className="flex-row">
          <ClipCard
            clip={nextClip}
            onPress={() => router.replace({ pathname: '/clip/[id]', params: { id: nextClip.id } })}
          />
          <View className="flex-1" />
        </View>
      </View>
    </ScrollView>
  );
}
