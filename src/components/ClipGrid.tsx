import { View } from 'react-native';

import { ClipCard } from './ClipCard';
import type { Clip } from '@/data/clips';

type Props = {
  clips: Clip[];
  onPressClip: (id: string) => void;
  /** Optional resume progress (0..100) per clip id — e.g. for "Continue Learning". */
  getProgress?: (id: string) => number | undefined;
};

/** Group items into rows of two for a 2-column grid. */
function inPairs<T>(items: T[]): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(items.slice(i, i + 2));
  return rows;
}

/** Reusable 2-column grid of clip cards (Home "Explore More", Explore screen). */
export function ClipGrid({ clips, onPressClip, getProgress }: Props) {
  return (
    <View className="gap-4">
      {inPairs(clips).map((row) => (
        <View key={row.map((c) => c.id).join('-')} className="flex-row gap-4">
          {row.map((clip) => (
            <ClipCard
              key={clip.id}
              clip={clip}
              onPress={() => onPressClip(clip.id)}
              progressPct={getProgress?.(clip.id)}
            />
          ))}
          {/* Keep the last odd card half-width */}
          {row.length === 1 ? <View className="flex-1" /> : null}
        </View>
      ))}
    </View>
  );
}
