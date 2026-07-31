import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import { Icon } from './Icon';
import { inr } from '@/data/campaigns';
import { clipDonation, type Clip } from '@/data/clips';

type Props = {
  clip: Clip;
  onPress?: () => void;
};

const FILL = { width: '100%', height: '100%' } as const;

/**
 * Compact clip card for Home's "Today's clips" row. Shows the duration and the amber
 * "+₹" the clip GENERATES (amber = giving). Learning-first: the ₹ is a small chip, not
 * the headline.
 */
export function TodayClipCard({ clip, onPress }: Props) {
  const donation = clipDonation(clip);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Watch ${clip.title}, ${clip.durationMin} minutes, generates ${inr(donation)}`}
      onPress={onPress}
      className="w-[164px] overflow-hidden rounded-card border border-border bg-surface active:opacity-90"
    >
      <View className="h-24 w-full bg-muted">
        <Image
          style={FILL}
          source={{ uri: clip.thumbnailUrl }}
          contentFit="cover"
          transition={200}
          accessibilityIgnoresInvertColors
        />
        <View className="absolute left-2 top-2 flex-row items-center gap-1 rounded-pill bg-black/55 px-2 py-1">
          <Icon name="schedule" size={11} color="#FFFFFF" />
          <Text className="font-inter-medium text-white text-label">
            {clip.durationMin} min
          </Text>
        </View>
        <View className="absolute bottom-2 right-2 rounded-pill bg-accent px-2 py-1">
          <Text className="font-inter-bold text-white text-label">
            +{inr(donation)}
          </Text>
        </View>
      </View>
      <View className="p-3">
        <Text
          numberOfLines={2}
          className="font-inter-semibold text-caption text-text-primary"
          style={{ minHeight: 36 }}
        >
          {clip.title}
        </Text>
        <Text className="mt-1 font-inter-medium text-label text-primary">{clip.category}</Text>
      </View>
    </Pressable>
  );
}
