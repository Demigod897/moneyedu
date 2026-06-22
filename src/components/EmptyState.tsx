import { Text, View } from 'react-native';

import { Icon, type IconName } from './Icon';
import { colors } from '@/theme/tokens';

type Props = {
  icon: IconName;
  message: string;
};

/** Dashed-border placeholder for sections with no content yet (e.g. a new user's history). */
export function EmptyState({ icon, message }: Props) {
  return (
    <View className="items-center rounded-card border-2 border-dashed border-border p-8">
      <View className="mb-4 h-16 w-16 items-center justify-center rounded-pill bg-muted">
        <Icon name={icon} size={30} color={colors.textSecondary} />
      </View>
      <Text className="px-4 text-center font-inter text-body text-text-secondary">{message}</Text>
    </View>
  );
}
