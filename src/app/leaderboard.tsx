import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { leaderRows, podium, type PodiumEntry, yourRank } from '@/data/leaderboard';
import { colors } from '@/theme/tokens';

function TeacherBadge() {
  return (
    <View className="rounded-pill bg-primary px-2 py-1">
      <Text className="font-inter-bold text-white text-label">
        Teacher
      </Text>
    </View>
  );
}

function PodiumCol({ e, size, crown }: { e: PodiumEntry; size: number; crown?: boolean }) {
  return (
    <View className="items-center">
      {crown ? <Text style={{ fontSize: 18 }}>👑</Text> : null}
      <View
        className="items-center justify-center rounded-pill bg-primary"
        style={{ width: size, height: size, borderWidth: crown ? 3 : 0, borderColor: colors.accent }}
      >
        <Text className="font-inter-bold text-white" style={{ fontSize: size > 56 ? 18 : 15 }}>
          {e.initials}
        </Text>
      </View>
      <View className="mt-2 flex-row items-center gap-1">
        <Text className="font-inter-semibold text-caption text-text-primary">{e.name}</Text>
        {e.teacher ? <TeacherBadge /> : null}
      </View>
      <Text className="font-inter-bold text-accent" style={{ fontSize: crown ? 13 : 11 }}>
        {e.amount}
      </Text>
    </View>
  );
}

/**
 * Leaderboard (LearnDaan v2). Ranked by ₹ GENERATED (giving), never watch-time. Two tabs
 * (donations ₹ / volunteer hours ⏱), a pinned "your rank" card, and Teacher badges for
 * volunteers. Only first names shown (privacy).
 */
export default function LeaderboardScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<'money' | 'hours'>('money');

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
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

        <ScrollView contentContainerClassName="px-screen pb-section" showsVerticalScrollIndicator={false}>
          <View className="flex-row items-baseline justify-between">
            <Text className="font-inter-extrabold text-heading text-text-primary">
              This Week&apos;s Top Givers
            </Text>
            <Text className="font-inter text-label text-text-secondary">Resets Sunday</Text>
          </View>

          {/* Tabs */}
          <View className="mt-4 flex-row gap-2">
            {(['money', 'hours'] as const).map((t) => {
              const on = tab === t;
              return (
                <Pressable
                  key={t}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  onPress={() => setTab(t)}
                  className={`flex-1 items-center rounded-pill py-2 ${on ? 'bg-primary' : 'border border-border bg-surface'}`}
                >
                  <Text
                    className={`font-inter-semibold text-caption ${on ? 'text-white' : 'text-text-secondary'}`}
                  >
                    {t === 'money' ? 'By donations ₹' : 'By volunteer hours ⏱'}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Podium */}
          <View className="mt-6 flex-row items-end justify-center gap-4">
            <PodiumCol e={podium.second} size={48} />
            <PodiumCol e={podium.first} size={64} crown />
            <PodiumCol e={podium.third} size={48} />
          </View>

          {/* Your rank */}
          <View className="mt-6 flex-row items-center justify-between rounded-card border border-teal-line bg-teal-soft px-card py-3">
            <Text className="font-inter-bold text-caption text-primary">
              #{yourRank.rank} · You · {yourRank.amount} this week
            </Text>
            <Text
              className="rounded-pill bg-success/10 px-2 py-1 font-inter-bold text-success text-label"
            >
              {yourRank.delta}
            </Text>
          </View>

          {/* Ranked rows */}
          <View className="mt-4">
            {leaderRows.map((r) => (
              <View key={r.rank} className="flex-row items-center gap-3 border-b border-border py-3">
                <Text
                  className="font-inter-semibold text-caption text-text-secondary"
                  style={{ width: 16 }}
                >
                  {r.rank}
                </Text>
                <View className="h-8 w-8 items-center justify-center rounded-pill bg-muted">
                  <Text className="font-inter-bold text-text-secondary text-label">
                    {r.initials}
                  </Text>
                </View>
                <View className="flex-1 flex-row items-center gap-2">
                  <Text className="font-inter-medium text-caption text-text-primary">{r.name}</Text>
                  {r.teacher ? <TeacherBadge /> : null}
                </View>
                <Text className="font-inter text-label text-text-secondary">{r.clips}</Text>
                <Text className="font-inter-bold text-caption text-accent">{r.amount}</Text>
              </View>
            ))}
          </View>

          <Text className="mt-3 font-inter text-label text-text-secondary">
            Only first names shown. Opt out in Settings.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
