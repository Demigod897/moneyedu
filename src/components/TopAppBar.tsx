import { Pressable, Text, View } from 'react-native';

import { Icon } from './Icon';
import { colors } from '@/theme/tokens';

type Props = {
  onMenuPress?: () => void;
  onAvatarPress?: () => void;
};

/**
 * Fixed-height top bar: menu button, LearnDaan wordmark, and the user avatar.
 * New users have no profile photo yet, so a generic person glyph is shown.
 */
export function TopAppBar({ onMenuPress, onAvatarPress }: Props) {
  return (
    <View className="h-16 flex-row items-center justify-between bg-surface px-screen">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        hitSlop={8}
        onPress={onMenuPress}
        className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
      >
        <Icon name="menu" size={26} color={colors.primary} />
      </Pressable>

      <Text className="font-inter-extrabold text-heading text-text-primary">
        Learn<Text className="text-primary">Daan</Text>
      </Text>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open profile"
        hitSlop={8}
        onPress={onAvatarPress}
        className="h-10 w-10 items-center justify-center overflow-hidden rounded-pill border border-border bg-muted active:opacity-80"
      >
        <Icon name="person" size={22} color={colors.textSecondary} />
      </Pressable>
    </View>
  );
}
