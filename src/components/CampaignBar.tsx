import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';

import { campaignFraction, inr, type Campaign } from '@/data/campaigns';

type Props = {
  campaign: Campaign;
  onPress?: () => void;
};

/**
 * Home campaign card (the soul of LearnDaan). White surface with an amber progress bar
 * (amber = giving) and the collective raised/goal + learner count. The user's own
 * contribution now lives in the "Your impact so far" card above, so this card is purely
 * the community goal.
 *
 * LEGAL (CLAUDE.md): ₹ figures are collective/auditable; NGO named with a text-only note
 * (full "Verified NGO · 80G" badge + sponsor text live on Campaign Detail).
 */
export function CampaignBar({ campaign: c, onPress }: Props) {
  const pct = Math.round(campaignFraction(c) * 100);
  const inKind = c.kind === 'in-kind';
  const badge = c.ngoName.trim().charAt(0).toUpperCase() || 'N';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${c.title}, ${pct}% funded`}
      onPress={onPress}
      className="rounded-card border border-border bg-surface p-card active:opacity-95"
    >
      <Text className="font-inter-bold text-label uppercase tracking-wide text-text-secondary">
        {c.label}
      </Text>

      {/* amber progress bar (amber = giving) */}
      <View className="mt-3 h-3 w-full overflow-hidden rounded-progress bg-muted">
        <LinearGradient
          colors={['#FBBF24', '#F59E0B'] as const}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ height: '100%', width: `${pct}%`, borderRadius: 8 }}
        />
      </View>

      <View className="mt-3 flex-row items-baseline justify-between">
        <Text className="font-inter-extrabold text-text-primary text-heading">
          {inKind ? `${c.unitsRaised} ${c.unitLabel}` : `${inr(c.raised)} raised`}
        </Text>
        <Text className="font-inter-medium text-caption text-text-secondary">
          {inKind ? `of ${c.unitsGoal}` : `${inr(c.goal)} goal`}
        </Text>
      </View>

      <Text className="mt-2 font-inter text-caption text-text-secondary">
        {pct}% there · {c.learners.toLocaleString('en-IN')} learners contributing
      </Text>

      <View className="mt-3 flex-row items-center gap-2">
        <View className="h-5 w-5 items-center justify-center rounded-pill bg-teal-soft">
          <Text className="font-inter-bold text-primary text-label">
            {badge}
          </Text>
        </View>
        <Text className="font-inter text-caption text-text-secondary">{c.ngoNote}</Text>
      </View>
    </Pressable>
  );
}
