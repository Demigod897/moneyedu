import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CampaignBar } from '@/components/CampaignBar';
import { ContinueCard } from '@/components/ContinueCard';
import { Icon } from '@/components/Icon';
import { ProgressBar } from '@/components/ProgressBar';
import { activeCampaign, inr } from '@/data/campaigns';
import { clipDonation, generatedFrom, getClip, type Clip } from '@/data/clips';
import { useAuth } from '@/lib/auth';
import { useProgress } from '@/lib/progress';

// Placeholder until real date-based streak tracking exists (v2). Demo data.
const STREAK_DAYS = 5;

const FILL = { width: '100%', height: '100%' } as const;

// Demo resume set until real progress tracking lands (mirrors STREAK_DAYS / profile STATS).
// First entry is the "Continue watching" resume card; the rest fill the Continue Learning row.
const DEMO_CONTINUE: { id: string; pct: number }[] = [
  { id: 'science-02', pct: 65 }, // The Water Cycle
  { id: 'money-03', pct: 75 }, // Understanding UPI
  { id: 'english-02', pct: 50 }, // Reading a Job Listing
  { id: 'digital-01', pct: 25 }, // Spotting Online Scams
];

function greeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/** Avatar initials from the user's name (falling back to email); empty when unknown. */
function initialsFrom(name: string | undefined, email: string | undefined): string {
  const source = name?.trim() || email?.trim() || '';
  if (!source) return '';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return source.slice(0, 2).toUpperCase();
}

export default function HomeScreen() {
  const router = useRouter();
  const { session } = useAuth();
  const { data: progress } = useProgress();

  const fullName = session?.user.user_metadata?.full_name;
  const name = typeof fullName === 'string' ? fullName : undefined;
  const email = session?.user.email ?? undefined;
  const firstName = name?.split(' ')[0];
  const title = firstName ? `${greeting()}, ${firstName}` : greeting();
  const avatar = initialsFrom(name, email);

  const entries = useMemo(() => Object.values(progress ?? {}), [progress]);
  const completedIds = entries.filter((p) => p.completed).map((p) => p.clipId);
  const userGenerated = generatedFrom(completedIds);

  // "Your impact so far" — real when the user has activity, else demo values (backend pending).
  const generatedRupees = userGenerated || 240;
  const clipsWatched = completedIds.length || 12;
  const childrenHelped = userGenerated ? Math.max(1, Math.round(userGenerated / 120)) : 2;

  // In-progress clips drive the resume card + Continue Learning row; demo set until backend.
  const inProgress = useMemo(
    () =>
      entries
        .filter((p) => !p.completed && p.progressPct > 0)
        .map((p) => ({ clip: getClip(p.clipId), pct: p.progressPct }))
        .filter((x): x is { clip: Clip; pct: number } => Boolean(x.clip)),
    [entries],
  );
  const continueList =
    inProgress.length > 0
      ? inProgress
      : DEMO_CONTINUE.map((d) => ({ clip: getClip(d.id) as Clip, pct: d.pct }));
  const resume = continueList[0];
  const ringList = continueList.slice(1);
  const minLeft = Math.max(1, Math.round(resume.clip.durationMin * (1 - resume.pct / 100)));

  const openClip = (id: string) => router.push({ pathname: '/clip/[id]', params: { id } });

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          contentContainerClassName="px-screen pb-section pt-3"
          showsVerticalScrollIndicator={false}
        >
          {/* Greeting + streak + avatar */}
          <View className="mb-4 flex-row items-center gap-3">
            <Text className="flex-1 font-inter-extrabold text-section text-text-primary" numberOfLines={1}>
              {title}
            </Text>
            <View className="flex-row items-center gap-1 rounded-pill bg-amber-soft px-3 py-1">
              <Text style={{ fontSize: 13 }}>🔥</Text>
              <Text className="font-inter-bold text-accent text-caption">
                {STREAK_DAYS}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Open profile"
              onPress={() => router.push('/profile')}
              hitSlop={8}
              className="h-9 w-9 items-center justify-center rounded-pill bg-primary active:opacity-80"
            >
              {avatar ? (
                <Text className="font-inter-bold text-white text-caption">
                  {avatar}
                </Text>
              ) : (
                <Icon name="person" size={18} color="#FFFFFF" />
              )}
            </Pressable>
          </View>

          {/* Your impact so far */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="See your impact"
            onPress={() => router.push('/impact')}
            className="active:opacity-95"
          >
            <LinearGradient
              colors={['#0F766E', '#0C5F58'] as const}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ borderRadius: 16, padding: 24 }}
            >
              <View className="flex-row items-center">
                <View className="flex-1">
                  <Text className="font-inter-bold text-label uppercase tracking-wide text-white/70">
                    Your impact so far
                  </Text>
                  <Text className="mt-2 font-inter-extrabold text-white text-heading">
                    {inr(generatedRupees)}
                  </Text>
                  <Text className="mt-1 font-inter text-caption text-white/90">
                    generated for children&apos;s education by you
                  </Text>
                  <Text className="mt-2 font-inter text-label text-white/70">
                    {clipsWatched} clips watched · {childrenHelped}{' '}
                    {childrenHelped === 1 ? 'child' : 'children'} helped
                  </Text>
                </View>
                <Icon name="chevron-right" size={22} color="rgba(255,255,255,0.7)" />
              </View>
            </LinearGradient>
          </Pressable>

          {/* Campaign bar */}
          <View className="mt-4">
            <CampaignBar campaign={activeCampaign} onPress={() => router.push('/campaign')} />
          </View>

          {/* Continue watching (resume) */}
          <View className="mt-section">
            <Text className="mb-3 font-inter-bold text-section text-text-primary">
              Continue watching
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Resume ${resume.clip.title}`}
              onPress={() => openClip(resume.clip.id)}
              className="flex-row items-center gap-3 rounded-card border border-border bg-surface p-3 active:opacity-90"
            >
              <View className="h-16 w-24 overflow-hidden rounded-button bg-muted">
                <Image
                  style={FILL}
                  source={{ uri: resume.clip.thumbnailUrl }}
                  contentFit="cover"
                  transition={200}
                  accessibilityIgnoresInvertColors
                />
              </View>
              <View className="flex-1">
                <Text numberOfLines={2} className="font-inter-semibold text-caption text-text-primary">
                  {resume.clip.title}
                </Text>
                <View className="mt-2">
                  <ProgressBar fraction={resume.pct / 100} />
                </View>
                <Text className="mt-2 font-inter text-label text-text-secondary">
                  {minLeft} min left ·{' '}
                  <Text className="font-inter-bold text-accent">
                    +{inr(clipDonation(resume.clip))}
                  </Text>{' '}
                  waiting
                </Text>
              </View>
            </Pressable>
          </View>

          {/* Continue Learning (progress rings) */}
          {ringList.length > 0 ? (
            <View className="mt-section">
              <Text className="mb-3 font-inter-bold text-section text-text-primary">
                Continue Learning
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="gap-3"
              >
                {ringList.map((item) => (
                  <ContinueCard
                    key={item.clip.id}
                    clip={item.clip}
                    progressPct={item.pct}
                    onPress={() => openClip(item.clip.id)}
                  />
                ))}
              </ScrollView>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
