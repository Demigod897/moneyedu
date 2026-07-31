import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import { ProgressRing } from './ProgressRing';
import { clipDonation, type Clip } from '@/data/clips';

type Props = {
  clip: Clip;
  /** 0..100 */
  progressPct: number;
  onPress?: () => void;
};

const FILL = { width: '100%', height: '100%' } as const;

/**
 * Horizontal "Continue Learning" card: a thumbnail with a resume progress ring (teal =
 * learning) and the amber +₹ donation chip still waiting on the clip (amber = giving),
 * with the clip title and progress below. Used in the Home row.
 */
export function ContinueCard({ clip, progressPct, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Resume ${clip.title}, ${progressPct} percent watched, plus ₹${clipDonation(clip)} waiting`}
      onPress={onPress}
      className="w-[150px] active:opacity-90"
    >
      <View className="h-24 w-full overflow-hidden rounded-card bg-muted">
        <Image
          style={FILL}
          source={{ uri: clip.thumbnailUrl }}
          contentFit="cover"
          transition={200}
          accessibilityIgnoresInvertColors
        />
        <View className="absolute left-2 top-2">
          <ProgressRing fraction={progressPct / 100} />
        </View>
        <View className="absolute right-2 top-2 rounded-pill bg-accent px-2 py-1">
          <Text className="font-inter-bold text-white text-label">
            +₹{clipDonation(clip)}
          </Text>
        </View>
      </View>
      <Text numberOfLines={2} className="mt-2 font-inter-semibold text-caption text-text-primary">
        {clip.title}
      </Text>
      <Text className="mt-1 font-inter text-label text-text-secondary">
        {progressPct}% watched
      </Text>
    </Pressable>
  );
}
