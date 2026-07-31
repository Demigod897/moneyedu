import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { userImpact } from '@/data/impact';
import { colors } from '@/theme/tokens';

const FILL = { width: '100%', height: '100%' } as const;

// 30-day activity heatmap — deterministic placeholder pattern (real data is backend-driven).
const HEAT_LEVELS = ['#EDEBE8', '#B9E0DB', '#5FA79E', '#0F766E'];
const HEATMAP = Array.from({ length: 30 }, (_, i) => HEAT_LEVELS[(i * 7 + 3) % HEAT_LEVELS.length]);

/** One stat card in the this-month row. */
function StatCard({ value, label, amber }: { value: string; label: string; amber?: boolean }) {
  return (
    <View className="flex-1 items-center rounded-card border border-border bg-surface p-3">
      <Text
        className={`font-inter-extrabold ${amber ? 'text-accent' : 'text-text-primary'}`}
        style={{ fontSize: 18 }}
      >
        {value}
      </Text>
      <Text className="mt-1 text-center font-inter text-label text-text-secondary">{label}</Text>
    </View>
  );
}

/**
 * Impact Dashboard (LearnDaan v2). Per-user ₹ is shown with "generated" wording; the donation
 * lifecycle is split into Queued vs Confirmed (never "donated" before transfer). amber = giving.
 */
export default function ImpactScreen() {
  const router = useRouter();
  const u = userImpact;

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          contentContainerClassName="px-screen pb-section pt-2"
          showsVerticalScrollIndicator={false}
        >
          <Text className="font-inter-extrabold text-heading text-text-primary">Your Impact</Text>

          {/* Lifetime hero */}
          <LinearGradient
            colors={['#0F766E', '#0C5F58'] as const}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ marginTop: 16, borderRadius: 16, padding: 24, alignItems: 'center' }}
          >
            <Text
              className="font-inter-extrabold text-heading"
              style={{ color: '#FBBF24' }}
            >
              {u.generatedLabel}
            </Text>
            <Text className="mt-1 font-inter text-caption text-white/90">
              generated for children&apos;s education
            </Text>
            <Text className="mt-2 text-center font-inter text-label text-white/75">
              {u.generatedConcrete}
            </Text>
          </LinearGradient>

          {/* Streak + heatmap */}
          <Text className="mt-section font-inter-bold text-section text-text-primary">
            🔥 {u.streakDays}-day streak
          </Text>
          <Text className="mt-1 font-inter text-label text-text-secondary">
            Watch 1 clip today to keep it going.
          </Text>
          <View className="mt-3 flex-row flex-wrap" style={{ gap: 5 }}>
            {HEATMAP.map((bg, i) => (
              <View key={i} style={{ width: 30, height: 30, borderRadius: 4, backgroundColor: bg }} />
            ))}
          </View>

          {/* This month stats */}
          <View className="mt-section flex-row gap-3">
            <StatCard value={String(u.clipsThisMonth)} label="clips" />
            <StatCard value={u.generatedThisMonthLabel} label="generated" amber />
            <StatCard value={String(u.childrenHelped)} label="children helped" />
          </View>
          <View className="mt-3 items-center">
            <Text
              className="rounded-pill bg-success/10 px-3 py-1 font-inter-bold text-success text-caption"
            >
              {u.vsLastMonthLabel} ↑
            </Text>
          </View>

          {/* Donation lifecycle — queued vs confirmed */}
          <View className="mt-section gap-3">
            <View className="flex-row items-center gap-3 rounded-card border border-amber-line bg-amber-soft p-3">
              <Icon name="schedule" size={18} color={colors.accent} />
              <Text className="flex-1 font-inter-medium text-caption text-text-primary">
                Queued: <Text className="font-inter-bold text-accent">{u.queuedLabel}</Text> ·{' '}
                {u.queuedNote}
              </Text>
            </View>
            <View className="flex-row items-center gap-3 rounded-card bg-success/10 p-3">
              <Icon name="check-circle" size={18} color={colors.success} />
              <Text className="flex-1 font-inter-medium text-caption text-text-primary">
                Confirmed: <Text className="font-inter-bold text-success">{u.confirmedLabel}</Text> ·
                received by NGOs
              </Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="link"
            onPress={() => router.push('/transparency')}
            className="mt-3 self-start active:opacity-60"
          >
            <Text className="font-inter-semibold text-caption text-cta">View public ledger →</Text>
          </Pressable>

          {/* Where your donations go */}
          <Text className="mt-section font-inter-bold text-section text-text-primary">
            Where your donations go
          </Text>
          <View className="mt-3 overflow-hidden rounded-card border border-border bg-surface">
            <View className="h-24 w-full bg-muted">
              <Image
                style={FILL}
                source={{ uri: u.story.imageUrl }}
                contentFit="cover"
                transition={200}
                accessibilityIgnoresInvertColors
              />
            </View>
            <Text className="p-card font-inter text-caption text-text-secondary">
              {u.story.body}
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
