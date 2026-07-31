import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';

import { contributors, donorTotal } from '@/data/donors';
import { colors } from '@/theme/tokens';

type Period = 'month' | 'all';

/**
 * Donor Dashboard — public Top Contributors wall (LearnDaan v2). Uniform, plain-text ranking by
 * amount; NO logos, no featured placements (a transparency report, not ad inventory — see
 * CLAUDE.md rule 10). Position is earned by giving.
 */
export default function DonorsScreen() {
  const router = useRouter();
  const [period, setPeriod] = useState<Period>('month');

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title: 'Top Contributors', headerTintColor: colors.primary }} />
      <ScrollView
        contentContainerClassName="px-screen pb-section pt-4"
        showsVerticalScrollIndicator={false}
      >
        <Text className="font-inter text-caption text-text-secondary">
          Every rupee on this wall reached a verified NGO. Updated live.
        </Text>

        {/* Period toggle */}
        <View className="mt-4 flex-row gap-2">
          {(['month', 'all'] as const).map((p) => {
            const on = period === p;
            return (
              <Pressable
                key={p}
                accessibilityRole="button"
                accessibilityState={{ selected: on }}
                onPress={() => setPeriod(p)}
                className={`rounded-pill px-4 py-2 ${on ? 'bg-primary' : 'border border-border bg-surface'}`}
              >
                <Text
                  className={`font-inter-semibold text-caption ${on ? 'text-white' : 'text-text-secondary'}`}
                >
                  {p === 'month' ? 'This month' : 'All time'}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Total banner */}
        <View className="mt-4 rounded-card border border-teal-line bg-teal-soft p-card">
          <Text className="font-inter-semibold text-body text-primary">
            {donorTotal.amount} donated by {donorTotal.orgs} organisations → {donorTotal.programs} NGO
            programs
          </Text>
        </View>

        {/* Ranked list — uniform rows, no logos */}
        <View className="mt-4">
          {contributors.map((c) => (
            <View
              key={c.rank}
              className="flex-row items-center justify-between border-b border-border py-4"
            >
              <View className="flex-1 pr-3">
                <Text className="font-inter-semibold text-body text-text-primary">
                  <Text className="font-inter text-text-secondary">{c.rank} · </Text>
                  {c.name}
                </Text>
                <Text className="mt-1 font-inter text-label text-text-secondary">{c.sub}</Text>
              </View>
              <Text className="font-inter-bold text-body text-accent">{c.amount}</Text>
            </View>
          ))}
        </View>

        {/* Partner CTA (the sales funnel entry) */}
        <View className="mt-6 items-center rounded-card border border-border bg-surface p-card">
          <Text className="font-inter-semibold text-caption text-text-primary">
            Want your organisation on this wall?
          </Text>
          <View className="mt-3 rounded-pill border border-primary px-4 py-2">
            <Text className="font-inter-bold text-caption text-primary">Partner with us</Text>
          </View>
        </View>

        <Pressable
          accessibilityRole="link"
          onPress={() => router.push('/transparency')}
          className="mt-4 active:opacity-60"
        >
          <Text className="font-inter-semibold text-label text-cta">View full public ledger →</Text>
        </Pressable>
        <Pressable accessibilityRole="link" className="mt-2 active:opacity-60">
          <Text className="font-inter-semibold text-label text-cta">How funds are verified →</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
