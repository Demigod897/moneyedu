import { Text, View } from 'react-native';

import { Icon } from './Icon';
import { type ProductAd } from '@/data/ads';
import { colors } from '@/theme/tokens';

type Props = {
  ad: ProductAd;
};

/**
 * Native product-ad card (LearnDaan v2). Placed 1-per-feed in Library, clearly labelled and
 * visually distinct from a clip.
 *
 * LEGAL (CLAUDE.md → ad rules): amber border + "Sponsored" label + price + Shop CTA make it
 * unmistakably an ad — never disguised as a clip; never implies the advertiser donated.
 * (`icon` stands in for a product photo until real creative is supplied.)
 */
export function SponsoredCard({ ad }: Props) {
  return (
    <View
      className="relative flex-row gap-3 rounded-card bg-surface p-3"
      style={{ borderWidth: 1.5, borderColor: colors.accent }}
    >
      <Text
        className="absolute right-3 top-3 font-inter-bold uppercase text-accent"
        style={{ fontSize: 11, letterSpacing: 1 }}
      >
        Sponsored
      </Text>
      <View className="h-[76px] w-[110px] items-center justify-center rounded-button bg-muted">
        <Icon name={ad.icon} size={28} color={colors.textSecondary} />
      </View>
      <View className="flex-1 pt-1">
        <Text className="font-inter-medium text-label text-text-secondary">{ad.brand}</Text>
        <Text
          numberOfLines={2}
          className="mt-1 font-inter-semibold text-caption text-text-primary"
        >
          {ad.title}
        </Text>
        <View className="mt-2 flex-row items-center justify-between">
          <Text className="font-inter-bold text-caption text-text-primary">{ad.price}</Text>
          <View className="rounded-pill px-4 py-1" style={{ borderWidth: 1, borderColor: colors.accent }}>
            <Text className="font-inter-bold text-accent text-label">
              Shop
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}
