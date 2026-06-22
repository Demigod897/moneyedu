import { Text, View } from 'react-native';

import { Icon } from './Icon';
import { communityImpact } from '@/data/impact';
import { colors } from '@/theme/tokens';

/**
 * Collective, non-monetary impact banner.
 *
 * LEGAL (see CLAUDE.md): framing is community-level and auditable — never a per-user
 * monetary claim. Copy and numbers come from `@/data/impact`, updated manually.
 */
export function CommunityImpactBanner() {
  const { schoolSupplyKitsFunded, month } = communityImpact;

  return (
    <View className="flex-row items-center gap-4 rounded-card border border-accent/20 bg-accent/10 p-4">
      <View className="h-12 w-12 items-center justify-center rounded-pill bg-surface">
        <Icon name="volunteer-activism" size={24} color={colors.accent} />
      </View>
      <View className="flex-1">
        <Text className="font-inter-medium text-caption text-text-primary">
          Learners helped fund{' '}
          <Text className="font-inter-bold">{schoolSupplyKitsFunded} school supply kits</Text> this
          month.
        </Text>
        <Text className="mt-0.5 font-inter text-label text-text-secondary">
          Community Impact · {month}
        </Text>
      </View>
    </View>
  );
}
