import { Pressable, Text, View } from 'react-native';

type Props = {
  title: string;
  /** Optional trailing action (e.g. "View all"). */
  actionLabel?: string;
  onActionPress?: () => void;
};

/** Row with a section title and an optional text action on the right. */
export function SectionHeading({ title, actionLabel, onActionPress }: Props) {
  return (
    <View className="mb-3 flex-row items-center justify-between">
      <Text className="font-inter-semibold text-section text-text-primary">{title}</Text>
      {actionLabel ? (
        <Pressable
          accessibilityRole="button"
          hitSlop={8}
          onPress={onActionPress}
          className="active:opacity-60"
        >
          <Text className="font-inter-semibold text-caption text-cta">{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
