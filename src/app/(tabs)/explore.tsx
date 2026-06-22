import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryPills } from '@/components/CategoryPills';
import { ClipGrid } from '@/components/ClipGrid';
import { EmptyState } from '@/components/EmptyState';
import { CATEGORIES, CLIPS, getClipsByCategory, type ClipCategory } from '@/data/clips';

type Filter = 'All' | ClipCategory;
const FILTERS: readonly Filter[] = ['All', ...CATEGORIES];

/**
 * Explore — category pills + clip grid (MVP Tier 1). No search bar yet (CLAUDE.md scope),
 * and cards show duration/category only, never a per-clip amount.
 */
export default function ExploreScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>('All');

  const clips = filter === 'All' ? CLIPS : getClipsByCategory(filter);
  const openClip = (id: string) => router.push({ pathname: '/clip/[id]', params: { id } });

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <View className="px-screen pb-stack-md pt-stack-sm">
          <Text className="font-inter-bold text-heading text-text-primary">Explore</Text>
          <Text className="mt-1 font-inter text-body text-text-secondary">
            Browse clips by category.
          </Text>
        </View>

        <CategoryPills options={FILTERS} selected={filter} onSelect={setFilter} />

        <ScrollView
          className="flex-1"
          contentContainerClassName="px-screen pb-section pt-section"
          showsVerticalScrollIndicator={false}
        >
          {clips.length > 0 ? (
            <ClipGrid clips={clips} onPressClip={openClip} />
          ) : (
            <EmptyState icon="inbox" message="No clips in this category yet. Check back soon." />
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
