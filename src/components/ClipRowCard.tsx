import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import { Icon, type IconName } from './Icon';
import type { Clip } from '@/data/clips';

type Badge = { label: string; tone: 'amber' | 'emerald'; icon?: IconName };

type Props = {
  clip: Clip;
  badge?: Badge;
  onPress?: () => void;
};

const FILL = { width: '100%', height: '100%' } as const;

/**
 * Wide clip card for Explore's horizontal rows ("Popular this week", "New this week").
 *
 * LEGAL (see CLAUDE.md): shows category + duration only — no per-clip amount, and no
 * real partner/provider names until written permission.
 */
export function ClipRowCard({ clip, badge, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Watch ${clip.title}, ${clip.durationMin} minutes`}
      onPress={onPress}
      className="w-[210px] overflow-hidden rounded-card border border-border bg-surface active:opacity-90"
    >
      <View className="h-28 w-full bg-muted">
        <Image
          style={FILL}
          source={{ uri: clip.thumbnailUrl }}
          contentFit="cover"
          transition={200}
          accessibilityIgnoresInvertColors
        />
        {badge ? (
          <View
            className={`absolute right-3 top-3 flex-row items-center gap-1 rounded-pill px-3 py-1 ${
              badge.tone === 'amber' ? 'bg-accent' : 'bg-success'
            }`}
          >
            {badge.icon ? <Icon name={badge.icon} size={12} color="#FFFFFF" /> : null}
            <Text className="font-inter-bold text-white text-label">
              {badge.label}
            </Text>
          </View>
        ) : null}
      </View>
      <View className="p-3">
        <Text numberOfLines={1} className="font-inter-bold text-caption text-text-primary">
          {clip.title}
        </Text>
        <View className="mt-2 flex-row items-center justify-between">
          <Text className="font-inter-semibold text-label text-primary">{clip.category}</Text>
          <Text className="font-inter text-label text-text-secondary">{clip.durationMin} min</Text>
        </View>
      </View>
    </Pressable>
  );
}
