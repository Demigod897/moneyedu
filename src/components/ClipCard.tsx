import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import { Icon } from './Icon';
import { ProgressBar } from './ProgressBar';
import type { Clip } from '@/data/clips';
import { colors } from '@/theme/tokens';

type Props = {
  clip: Clip;
  onPress?: () => void;
  /** 0..100. When set between 1 and 99, shows a resume progress bar ("Continue Learning"). */
  progressPct?: number;
};

const FILL = { width: '100%', height: '100%' } as const;

/**
 * Compact clip card for grids (Home "Explore More", Explore screen).
 *
 * LEGAL (see CLAUDE.md): shows duration and category only — no per-clip monetary amount.
 */
export function ClipCard({ clip, onPress, progressPct }: Props) {
  const showProgress = typeof progressPct === 'number' && progressPct > 0 && progressPct < 100;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        showProgress
          ? `Resume ${clip.title}, ${progressPct} percent watched`
          : `Watch ${clip.title}, ${clip.durationMin} minutes`
      }
      onPress={onPress}
      className="flex-1 overflow-hidden rounded-card border border-border bg-surface active:opacity-90"
    >
      <View className="aspect-video w-full bg-muted">
        <Image
          style={FILL}
          source={{ uri: clip.thumbnailUrl }}
          contentFit="cover"
          transition={200}
          accessibilityIgnoresInvertColors
        />
      </View>
      <View className="flex-1 p-3">
        <Text numberOfLines={2} className="flex-1 font-inter-medium text-caption text-text-primary">
          {clip.title}
        </Text>
        <View className="mt-2 flex-row items-center justify-between">
          <View className="flex-row items-center gap-1">
            <Icon name="schedule" size={14} color={colors.textSecondary} />
            <Text className="font-inter text-label text-text-secondary">{clip.durationMin} min</Text>
          </View>
          <Text numberOfLines={1} className="font-inter text-label text-text-secondary">
            {clip.category}
          </Text>
        </View>
        {showProgress ? (
          <View className="mt-3">
            <ProgressBar fraction={progressPct / 100} />
            <Text className="mt-1 font-inter text-label text-text-secondary">
              {progressPct}% watched
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}
