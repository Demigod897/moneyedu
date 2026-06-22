import { View } from 'react-native';

type Props = {
  /** 0..1 */
  fraction: number;
};

/** Single, slim playback progress bar (8px radius per the design system). */
export function ProgressBar({ fraction }: Props) {
  const pct = Math.max(0, Math.min(1, fraction)) * 100;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ now: Math.round(pct), min: 0, max: 100 }}
      className="h-2 w-full overflow-hidden rounded-progress bg-muted"
    >
      <View className="h-full rounded-progress bg-cta" style={{ width: `${pct}%` }} />
    </View>
  );
}
