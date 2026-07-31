import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  AppState,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';

import { Button } from '@/components/Button';
import { ClipPlayer } from '@/components/ClipPlayer';
import { ClipCard } from '@/components/ClipCard';
import { Icon, type IconName } from '@/components/Icon';
import { SectionHeading } from '@/components/SectionHeading';
import { inr } from '@/data/campaigns';
import { clipDonation, getClip, getNextClip } from '@/data/clips';
import { useAuth } from '@/lib/auth';
import { useProgress, useSaveProgress } from '@/lib/progress';
import { isSupabaseConfigured } from '@/lib/supabase';
import { colors } from '@/theme/tokens';

/**
 * Player screen (LearnDaan v2). A DUAL progress bar welds learning to giving — a teal
 * "Video" bar and a synced amber "Donation · ₹X of ₹Y building" bar. Leaving the app pauses
 * both. Finishing advances to Completion. Wording stays "building/unlock", never "earn".
 */
function fmtTime(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

type CheckState = 'passed' | 'pending' | 'warn';
function FraudCheck({ label, state }: { label: string; state: CheckState }) {
  const icon: IconName =
    state === 'passed'
      ? 'check-circle'
      : state === 'warn'
        ? 'error-outline'
        : 'radio-button-unchecked';
  const color =
    state === 'passed' ? colors.success : state === 'warn' ? colors.accent : colors.textSecondary;
  return (
    <View className="flex-row items-center gap-2">
      <Icon name={icon} size={15} color={color} />
      <Text className="font-inter-medium text-label text-text-secondary">{label}</Text>
    </View>
  );
}

export default function ClipScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { session } = useAuth();
  const saveProgress = useSaveProgress();
  const { data: progress, isLoading: progressLoading } = useProgress();

  // Saved resume point. Only resume clips that were started but not finished; a
  // completed clip reopens from the start (rewatch).
  const saved = id ? progress?.[id] : undefined;
  const startAtFraction = saved && !saved.completed ? saved.progressPct / 100 : 0;

  const [fraction, setFraction] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showPauseModal, setShowPauseModal] = useState(false);
  const [tabSwitched, setTabSwitched] = useState(false);
  const completedRef = useRef(false);
  // Latest values for the on-exit save below, so the cleanup never goes stale.
  const fractionRef = useRef(0);
  const sessionRef = useRef(session);
  const wasCompletedRef = useRef(false);

  // Keep the exit-save refs current without writing refs during render.
  useEffect(() => {
    sessionRef.current = session;
    wasCompletedRef.current = Boolean(saved?.completed);
  });

  const clip = getClip(id);

  const handleProgress = useCallback((next: number) => {
    setFraction(next);
    fractionRef.current = next;
  }, []);

  const handleComplete = useCallback(() => {
    if (completedRef.current || !clip) return;
    completedRef.current = true;

    // Best-effort progress save — no-op until Supabase is configured and signed in.
    if (isSupabaseConfigured && session) {
      saveProgress.mutate({ clipId: clip.id, progressPct: 100, completed: true });
    }
    router.replace({ pathname: '/quiz', params: { clipId: clip.id } });
  }, [clip, session, saveProgress, router]);

  // Save partial progress when leaving mid-clip, so the clip shows up under
  // "Continue watching" on Home. Skipped if the clip finished (already saved at 100%).
  useEffect(() => {
    return () => {
      const pct = Math.round(fractionRef.current * 100);
      // Skip if finished this session, already completed before, or barely watched.
      if (completedRef.current || wasCompletedRef.current || pct <= 1 || pct >= 100) return;
      if (isSupabaseConfigured && sessionRef.current && id) {
        saveProgress.mutate({ clipId: id, progressPct: pct, completed: false });
      }
    };
    // `id` is fixed per screen instance; mutate is stable. Run the cleanup on unmount only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  // Anti-fraud: leaving the app / tab while watching pauses playback (donation pauses too)
  // and nags the user to come back, so idle background watching can't quietly build donations.
  useEffect(() => {
    const onLeave = () => {
      setPaused(true);
      setShowPauseModal(true);
      setTabSwitched(true);
    };
    if (Platform.OS === 'web') {
      const onVisibility = () => {
        if (document.visibilityState === 'hidden') onLeave();
      };
      document.addEventListener('visibilitychange', onVisibility);
      window.addEventListener('blur', onLeave);
      return () => {
        document.removeEventListener('visibilitychange', onVisibility);
        window.removeEventListener('blur', onLeave);
      };
    }
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') onLeave();
    });
    return () => sub.remove();
  }, []);

  const resumeWatching = () => {
    setShowPauseModal(false);
    setPaused(false);
  };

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
  // Until the first timeUpdate fires, show the saved resume point on the bar.
  const displayFraction = fraction > 0 ? fraction : startAtFraction;
  const pct = Math.round(displayFraction * 100);
  const totalSec = clip.durationMin * 60;
  const donationTotal = clipDonation(clip);
  const donationBuilt = Math.round(displayFraction * donationTotal);

  return (
    <>
      <ScrollView
        className="flex-1 bg-background"
        contentContainerClassName="px-screen pb-section pt-4"
        showsVerticalScrollIndicator={false}
      >
        <Stack.Screen options={{ title: clip.title, headerTintColor: colors.primary }} />

        {/* Wait for the saved resume point before mounting the player, so it seeks correctly. */}
        {progressLoading ? (
          <View className="aspect-video w-full items-center justify-center rounded-card bg-muted">
            <ActivityIndicator color={colors.primary} />
          </View>
        ) : (
          <ClipPlayer
            clip={clip}
            startAtFraction={startAtFraction}
            paused={paused}
            onProgress={handleProgress}
            onEnded={handleComplete}
          />
        )}

        {/* Dual progress bar — teal learning + synced amber giving (LearnDaan signature) */}
        <View className="mb-4 mt-4 gap-3">
          <View>
            <Text className="mb-1 font-inter-medium text-label text-text-secondary">
              Video · {fmtTime(displayFraction * totalSec)} / {fmtTime(totalSec)}
            </Text>
            <View className="h-2 w-full overflow-hidden rounded-progress bg-muted">
              <View className="h-full rounded-progress bg-primary" style={{ width: `${pct}%` }} />
            </View>
          </View>
          <View>
            <View className="mb-1 flex-row items-center justify-between">
              <Text className="font-inter-medium text-label text-text-secondary">
                Donation · <Text className="font-inter-bold text-accent">{inr(donationBuilt)}</Text>{' '}
                of {inr(donationTotal)} building
              </Text>
              <Pressable accessibilityRole="link" hitSlop={6} onPress={() => router.push('/impact')}>
                <Text className="font-inter-medium text-label text-cta">How does this work?</Text>
              </Pressable>
            </View>
            <View className="h-2 w-full overflow-hidden rounded-progress bg-muted">
              <View className="h-full rounded-progress bg-accent" style={{ width: `${pct}%` }} />
            </View>
          </View>
        </View>

        {/* Anti-skip note — never "earn" (design law) */}
        <View className="mb-4 flex-row items-center gap-2 self-start rounded-pill bg-muted px-3 py-2">
          <Icon name="info-outline" size={14} color={colors.textSecondary} />
          <Text className="font-inter-medium text-label text-text-secondary">
            Watching builds the donation — skipping pauses it
          </Text>
        </View>

        {/* Title + meta */}
        <Text className="font-inter-bold text-heading text-text-primary">{clip.title}</Text>
        <View className="mt-2 flex-row items-center gap-3">
          <View className="flex-row items-center gap-1">
            <Icon name="schedule" size={15} color={colors.textSecondary} />
            <Text className="font-inter text-caption text-text-secondary">
              {clip.durationMin} min
            </Text>
          </View>
          <Text className="font-inter text-caption text-text-secondary">{clip.category}</Text>
        </View>

        <Text className="mt-4 font-inter text-body text-text-secondary">{clip.description}</Text>

        {/* Watch-integrity checks — trust through transparency */}
        <View className="mt-4 flex-row items-center gap-4">
          <FraudCheck label="80% watched" state={displayFraction >= 0.8 ? 'passed' : 'pending'} />
          <FraudCheck
            label={tabSwitched ? 'Tab-switch' : 'No tab-switch'}
            state={tabSwitched ? 'warn' : 'passed'}
          />
          <FraudCheck label="Quiz" state="pending" />
        </View>

        {/* Up next — supports the core loop (watch a second clip) */}
        <View className="mt-section">
          <SectionHeading title="Up Next" />
          <View className="flex-row">
            <ClipCard
              clip={nextClip}
              onPress={() =>
                router.replace({ pathname: '/clip/[id]', params: { id: nextClip.id } })
              }
            />
            <View className="flex-1" />
          </View>
        </View>
      </ScrollView>

      <Modal visible={showPauseModal} transparent animationType="fade" onRequestClose={resumeWatching}>
        <View className="flex-1 items-center justify-center bg-black/60 px-screen">
          <View className="w-full items-center rounded-card bg-surface p-6">
            <View className="h-14 w-14 items-center justify-center rounded-pill bg-amber-soft">
              <Icon name="pause" size={28} color={colors.accent} />
            </View>
            <Text className="mt-4 font-inter-bold text-section text-text-primary">
              Paused — donation paused too
            </Text>
            <Text className="mt-2 text-center font-inter text-caption text-text-secondary">
              Come back to finish the clip and unlock it.
            </Text>
            <View className="mt-6 w-full">
              <Button label="Resume watching" onPress={resumeWatching} />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}
