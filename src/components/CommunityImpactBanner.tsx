import { Pressable, Text, View } from 'react-native';

import { Icon } from './Icon';
import { communityImpact } from '@/data/impact';

type Props = {
  onPress?: () => void;
};

/**
 * Collective, non-monetary impact banner — solid amber, the most prominent strip on Home.
 *
 * LEGAL (see CLAUDE.md): framing is community-level and auditable — never a per-user
 * monetary claim, never "earn". Copy/numbers come from `@/data/impact` (updated manually).
 */
export function CommunityImpactBanner({ onPress }: Props) {
  const { schoolSupplyKitsFunded, learnersThisMonth } = communityImpact;
  const learners = learnersThisMonth.toLocaleString('en-IN');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="See community impact"
      onPress={onPress}
      className="flex-row items-center gap-3 rounded-card bg-accent p-4 shadow-sm active:opacity-90"
    >
      <View className="h-10 w-10 items-center justify-center rounded-card bg-white/20">
        <Icon name="volunteer-activism" size={22} color="#FFFFFF" />
      </View>
      <Text className="flex-1 font-inter-bold text-caption text-white">
        This month, {learners} learners helped fund {schoolSupplyKitsFunded}+ school kits.
      </Text>
    </Pressable>
  );
}
