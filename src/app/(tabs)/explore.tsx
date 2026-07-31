import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryPills } from '@/components/CategoryPills';
import { ClipGrid } from '@/components/ClipGrid';
import { ClipRowCard } from '@/components/ClipRowCard';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { SectionHeading } from '@/components/SectionHeading';
import { SponsoredCard } from '@/components/SponsoredCard';
import { pickAd } from '@/data/ads';
import { CATEGORIES, CLIPS, getClipsByCategory, type ClipCategory } from '@/data/clips';
import { colors } from '@/theme/tokens';

type Filter = 'All' | ClipCategory;
const FILTERS: readonly Filter[] = ['All', ...CATEGORIES];

// Soft tints alternate across the "Browse by subject" grid.
const SUBJECT_TINTS = [
  'bg-teal-soft border-teal-line',
  'bg-amber-soft border-amber-line',
] as const;

/**
 * Explore — search, category pills, and curated rows (Popular / Browse by subject / New).
 *
 * LEGAL (see CLAUDE.md): cards show category + duration only (no per-clip amount, no real
 * partner names). Subjects and counts come from the real `CLIPS` catalogue.
 */
export default function ExploreScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>('All');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const searching = q.length > 0;

  const openClip = (id: string) => router.push({ pathname: '/clip/[id]', params: { id } });

  const results = useMemo(
    () =>
      searching
        ? CLIPS.filter(
            (c) => c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q),
          )
        : [],
    [q, searching],
  );

  const popular = CLIPS.slice(0, 5);
  const recent = CLIPS.slice(-4);

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          className="flex-1"
          contentContainerClassName="pb-section pt-2"
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text className="px-screen font-inter-extrabold text-heading text-text-primary">
            Library
          </Text>

          {/* Search */}
          <View className="mt-4 flex-row items-center gap-3 px-screen">
            <View
              className="flex-1 flex-row items-center gap-3 rounded-card border border-border bg-surface px-4"
              style={{ height: 50 }}
            >
              <Icon name="search" size={19} color={colors.primary} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search for a skill..."
                placeholderTextColor={colors.textSecondary}
                className="flex-1 font-inter text-body text-text-primary"
                style={{ height: 50 }}
                returnKeyType="search"
                autoCorrect={false}
              />
              {searching ? (
                <Pressable accessibilityLabel="Clear search" hitSlop={8} onPress={() => setQuery('')}>
                  <Icon name="close" size={18} color={colors.textSecondary} />
                </Pressable>
              ) : null}
            </View>
            <View className="h-[50px] w-[50px] items-center justify-center rounded-card bg-primary">
              <Icon name="tune" size={20} color="#FFFFFF" />
            </View>
          </View>

          {searching ? (
            <View className="px-screen pt-section">
              {results.length > 0 ? (
                <ClipGrid clips={results} onPressClip={openClip} />
              ) : (
                <EmptyState icon="search-off" message={`No clips match "${query.trim()}".`} />
              )}
            </View>
          ) : (
            <>
              {/* Category filter */}
              <View className="mt-4">
                <CategoryPills options={FILTERS} selected={filter} onSelect={setFilter} />
              </View>

              {filter !== 'All' ? (
                <View className="px-screen pt-section">
                  <ClipGrid clips={getClipsByCategory(filter)} onPressClip={openClip} />
                </View>
              ) : (
                <>
                  {/* Popular this week */}
                  <View className="px-screen pt-section">
                    <SectionHeading title="Popular This Week" />
                  </View>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerClassName="gap-3 px-screen"
                  >
                    {popular.map((clip, i) => (
                      <ClipRowCard
                        key={clip.id}
                        clip={clip}
                        badge={
                          i === 0
                            ? { label: 'Trending', tone: 'amber', icon: 'whatshot' }
                            : undefined
                        }
                        onPress={() => openClip(clip.id)}
                      />
                    ))}
                  </ScrollView>

                  {/* Browse by subject */}
                  <View className="px-screen pt-section">
                    <SectionHeading title="Browse by Subject" />
                    <View className="flex-row flex-wrap gap-3">
                      {CATEGORIES.map((cat, i) => (
                        <Pressable
                          key={cat}
                          accessibilityRole="button"
                          onPress={() => setFilter(cat)}
                          className={`min-w-[47%] flex-1 rounded-card border p-card active:opacity-90 ${
                            SUBJECT_TINTS[i % SUBJECT_TINTS.length]
                          }`}
                        >
                          <Text className="font-inter-bold text-body text-text-primary">{cat}</Text>
                          <Text className="mt-1 font-inter-medium text-label text-text-secondary">
                            {getClipsByCategory(cat).length} clips
                          </Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>

                  {/* Sponsored product card — one per feed, clearly labelled, never a clip */}
                  <View className="px-screen pt-section">
                    <SponsoredCard ad={pickAd(1)} />
                  </View>

                  {/* New this week */}
                  <View className="px-screen pt-section">
                    <SectionHeading title="New This Week" />
                  </View>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerClassName="gap-3 px-screen"
                  >
                    {recent.map((clip) => (
                      <ClipRowCard
                        key={clip.id}
                        clip={clip}
                        badge={{ label: 'NEW', tone: 'emerald' }}
                        onPress={() => openClip(clip.id)}
                      />
                    ))}
                  </ScrollView>
                </>
              )}
            </>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
