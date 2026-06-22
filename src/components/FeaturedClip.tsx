import { Image } from 'expo-image';
import { Pressable, Text, View } from 'react-native';

import { Button } from './Button';
import { Icon } from './Icon';
import type { Clip } from '@/data/clips';
import { colors } from '@/theme/tokens';

type Props = {
  clip: Clip;
  onPress?: () => void;
};

const FILL = { width: '100%', height: '100%' } as const;

/**
 * Large featured clip card for the top of Home.
 *
 * LEGAL (see CLAUDE.md): the donation cue is qualitative ("Unlocks a donation") — no
 * per-clip monetary amount, and "unlock" framing rather than "earn".
 */
export function FeaturedClip({ clip, onPress }: Props) {
  return (
    <View className="overflow-hidden rounded-card border border-border bg-surface shadow-sm">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Play ${clip.title}`}
        onPress={onPress}
        className="aspect-video w-full bg-muted active:opacity-95"
      >
        <Image
          style={FILL}
          source={{ uri: clip.thumbnailUrl }}
          contentFit="cover"
          transition={200}
          accessibilityIgnoresInvertColors
        />

        {/* Play affordance */}
        <View className="absolute inset-0 items-center justify-center">
          <View className="h-16 w-16 items-center justify-center rounded-pill bg-cta shadow-md">
            <Icon name="play-arrow" size={34} color="#FFFFFF" />
          </View>
        </View>

        {/* Meta chips */}
        <View className="absolute left-3 top-3 flex-row gap-2">
          <View className="rounded-pill bg-surface/90 px-3 py-1">
            <Text className="font-inter-semibold text-label text-text-primary">{clip.category}</Text>
          </View>
          <View className="flex-row items-center gap-1 rounded-pill bg-black/50 px-3 py-1">
            <Icon name="schedule" size={13} color="#FFFFFF" />
            <Text className="font-inter-medium text-label text-white">{clip.durationMin} min</Text>
          </View>
        </View>
      </Pressable>

      <View className="p-card">
        <Text className="font-inter-semibold text-section text-text-primary">{clip.title}</Text>
        <Text numberOfLines={2} className="mt-1 font-inter text-caption text-text-secondary">
          {clip.description}
        </Text>

        <View className="mb-4 mt-3 flex-row items-center gap-1.5">
          <Icon name="volunteer-activism" size={16} color={colors.accent} />
          <Text className="font-inter-semibold text-caption text-accent">Unlocks a donation</Text>
        </View>

        <Button label="Watch & unlock a donation" onPress={onPress} />
      </View>
    </View>
  );
}
