import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon, type IconName } from './Icon';
import { colors } from '@/theme/tokens';

type Props = {
  title: string;
  message: string;
  icon: IconName;
};

/** Placeholder screen for MVP sections that aren't built yet. */
export function ComingSoon({ title, message, icon }: Props) {
  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <View className="flex-1 items-center justify-center px-screen">
        <View className="mb-5 h-20 w-20 items-center justify-center rounded-pill bg-muted">
          <Icon name={icon} size={36} color={colors.primary} />
        </View>
        <Text className="font-inter-bold text-heading text-text-primary">{title}</Text>
        <Text className="mt-2 text-center font-inter text-body text-text-secondary">{message}</Text>
        </View>
      </SafeAreaView>
    </View>
  );
}
