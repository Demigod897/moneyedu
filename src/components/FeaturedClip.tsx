import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import { Icon } from './Icon';
import type { Clip } from '@/data/clips';
import { colors } from '@/theme/tokens';

type Props = {
  clip: Clip;
  onPress?: () => void;
};

const FILL = { width: '100%', height: '100%' } as const;

/**
 * Large featured clip card for the top of Home. Learning-first: it sells the skill,
 * not the donation (LearnDaan keeps the donation cue off the clip itself). The whole
 * card taps to play.
 */
export function FeaturedClip({ clip, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Play ${clip.title}`}
      onPress={onPress}
      className="overflow-hidden rounded-card border border-border bg-surface shadow-sm active:opacity-95"
    >
      <View className="aspect-video w-full bg-muted">
        <Image
          style={FILL}
          source={{ uri: clip.thumbnailUrl }}
          contentFit="cover"
          transition={200}
          accessibilityIgnoresInvertColors
        />

        {/* Play affordance */}
        <View className="absolute inset-0 items-center justify-center">
          <View className="h-14 w-14 items-center justify-center rounded-pill bg-surface/95 shadow-md">
            <Icon name="play-arrow" size={30} color={colors.primary} />
          </View>
        </View>

        {/* Duration badge */}
        <View className="absolute bottom-3 right-3 flex-row items-center gap-1 rounded-pill bg-black/55 px-3 py-1">
          <Icon name="schedule" size={12} color="#FFFFFF" />
          <Text className="font-inter-medium text-label text-white">{clip.durationMin} min</Text>
        </View>
      </View>

      <View className="p-card">
        <Text className="font-inter-bold text-section text-text-primary">{clip.title}</Text>
        <View className="mt-2 flex-row items-center gap-2">
          <View className="flex-row items-center gap-2 rounded-pill bg-teal-soft px-3 py-1">
            <View className="h-1.5 w-1.5 rounded-pill bg-primary" />
            <Text className="font-inter-semibold text-label text-primary">{clip.category}</Text>
          </View>
          <Text className="font-inter text-caption text-text-secondary">
            {clip.durationMin} min watch
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
