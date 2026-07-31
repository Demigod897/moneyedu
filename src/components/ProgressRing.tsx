import { Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

import { colors } from '@/theme/tokens';

type Props = {
  /** 0..1 */
  fraction: number;
  size?: number;
  strokeWidth?: number;
  /** Track colour behind the teal arc (defaults to a translucent white for image overlays). */
  track?: string;
};

/**
 * Circular progress ring with the percentage in a solid centre chip — the
 * "resume" indicator on Continue Learning thumbnails. SVG so it renders the same
 * on iOS, Android, and web (CSS conic-gradient isn't available on native).
 */
export function ProgressRing({
  fraction,
  size = 34,
  strokeWidth = 4,
  track = 'rgba(255,255,255,0.55)',
}: Props) {
  const pct = Math.max(0, Math.min(1, fraction));
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;
  const inner = size - strokeWidth * 2;

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg
        width={size}
        height={size}
        style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}
      >
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={strokeWidth} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={colors.primary}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - pct)}
          strokeLinecap="round"
        />
      </Svg>
      <View
        style={{ width: inner, height: inner }}
        className="items-center justify-center rounded-pill bg-surface"
      >
        <Text className="font-inter-extrabold text-primary text-label">
          {Math.round(pct * 100)}%
        </Text>
      </View>
    </View>
  );
}
