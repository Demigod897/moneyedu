import { type IconName } from '@/components/Icon';

/**
 * Educational-product ad inventory (LearnDaan v2 monetisation). Shown ONE at a time,
 * below the celebration on Donation Unlocked and as native cards in Library.
 *
 * LEGAL (CLAUDE.md → Monetisation / ad rules): every placement is labelled "Sponsored";
 * the ad NEVER implies the advertiser made the donation. In production, inventory comes from
 * AdMob (category-blocked) + direct brand deals — these are placeholder sample products.
 * `icon` stands in for a product photo until real creative is supplied.
 */
export type ProductAd = {
  id: string;
  brand: string;
  title: string;
  price: string;
  icon: IconName;
};

export const productAds: ProductAd[] = [
  {
    id: 'doms-smart-kit',
    brand: 'DOMS',
    title: 'Smart Kit — 17 art essentials for young creators',
    price: '₹349',
    icon: 'palette',
  },
  {
    id: 'skybags-astir',
    brand: 'Skybags',
    title: 'Astir School Backpack — built for heavy books',
    price: '₹1,299',
    icon: 'backpack',
  },
  {
    id: 'classmate-notebooks',
    brand: 'Classmate',
    title: 'Notebook 6-pack — ruled, 172 pages',
    price: '₹270',
    icon: 'menu-book',
  },
];

/** Deterministically pick one ad (so the same screen shows a stable product). */
export function pickAd(seed: number): ProductAd {
  return productAds[Math.abs(seed) % productAds.length];
}
