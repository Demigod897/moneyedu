import { Text, View } from 'react-native';

import { Icon, type IconName } from './Icon';
import { colors } from '@/theme/tokens';

type Props = {
  value: string;
  label: string;
  icon?: IconName;
};

/** Small stat card: a value with a caption. Used for aggregate, non-monetary figures. */
export function StatTile({ value, label, icon }: Props) {
  return (
    <View className="flex-1 rounded-card border border-border bg-surface p-card">
      {icon ? <Icon name={icon} size={20} color={colors.success} /> : null}
      <Text className="mt-2 font-inter-bold text-heading text-text-primary">{value}</Text>
      <Text className="mt-0.5 font-inter text-label text-text-secondary">{label}</Text>
    </View>
  );
}
