import { Pressable, ScrollView, Text } from 'react-native';

type Props<T extends string> = {
  options: readonly T[];
  selected: T;
  onSelect: (value: T) => void;
};

/** Horizontally scrolling filter pills (e.g. clip categories). */
export function CategoryPills<T extends string>({ options, selected, onSelect }: Props<T>) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      className="grow-0"
      contentContainerClassName="gap-2 px-screen"
    >
      {options.map((option) => {
        const active = option === selected;
        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onSelect(option)}
            className={`min-h-touch justify-center rounded-pill px-4 active:opacity-80 ${
              active ? 'bg-primary' : 'border border-border bg-surface'
            }`}
          >
            <Text
              className={`font-inter-medium text-caption ${active ? 'text-white' : 'text-text-secondary'}`}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
