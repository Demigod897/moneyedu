import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/Icon';
import { opportunities, type Opportunity } from '@/data/volunteer';
import { colors } from '@/theme/tokens';

const PILLS = ['All', 'Virtual', 'Near me', 'Art', 'English'];

function OpportunityCard({ o, onPress }: { o: Opportunity; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="rounded-card border border-border bg-surface p-card active:opacity-90"
    >
      <View className="flex-row items-center gap-2">
        <View className="h-6 w-6 items-center justify-center rounded-button bg-teal-soft">
          <Text className="font-inter-extrabold text-primary text-label">
            {o.ngoInitials}
          </Text>
        </View>
        <Text className="font-inter-bold text-caption text-text-primary">{o.ngo}</Text>
        <View className="flex-row items-center gap-1 rounded-pill bg-success/10 px-2 py-1">
          <Icon name="verified" size={10} color={colors.success} />
          <Text className="font-inter-bold text-success text-label">
            Verified
          </Text>
        </View>
      </View>

      <Text className="mt-2 font-inter-semibold text-label text-primary">
        {o.virtual ? '💻 ' : '📍 '}
        {o.mode}
      </Text>
      <Text className="mt-1 font-inter-bold text-body text-text-primary">{o.title}</Text>

      <View className="mt-2 flex-row flex-wrap gap-2">
        {o.tags.map((t) => (
          <Text
            key={t}
            className="rounded-pill bg-muted px-2 py-1 font-inter-medium text-text-secondary text-label"
          >
            {t}
          </Text>
        ))}
      </View>

      {/* Shield safety line — on every card, without exception */}
      <View className="mt-3 flex-row items-center gap-2">
        <Icon name="shield" size={12} color={colors.textSecondary} />
        <Text className="font-inter text-label text-text-secondary">
          Supervised by NGO staff · verification required
        </Text>
      </View>

      <Text className="mt-3 font-inter-semibold text-caption text-cta">View & apply →</Text>
    </Pressable>
  );
}

/**
 * Volunteer Opportunities (LearnDaan v2). Only VERIFIED NGOs post — users browse, never create.
 * Every card carries the NGO's verified badge + a shield safety line. Virtual listed first.
 */
export default function OpportunitiesScreen() {
  const router = useRouter();
  const [pill, setPill] = useState('All');
  const [mode, setMode] = useState<'virtual' | 'inperson'>('virtual');

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <View className="flex-row items-center justify-between px-screen pt-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            hitSlop={8}
            onPress={() => router.back()}
            className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
          >
            <Icon name="chevron-left" size={26} color={colors.textSecondary} />
          </Pressable>
          <Text className="font-inter-extrabold text-heading text-text-primary">Opportunities</Text>
          <Icon name="tune" size={22} color={colors.textPrimary} />
        </View>

        <ScrollView contentContainerClassName="pb-section pt-2" showsVerticalScrollIndicator={false}>
          {/* Filter pills */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerClassName="gap-2 px-screen"
          >
            {PILLS.map((p) => {
              const on = p === pill;
              return (
                <Pressable
                  key={p}
                  accessibilityRole="button"
                  onPress={() => setPill(p)}
                  className={`min-h-[36px] justify-center rounded-pill px-4 ${on ? 'bg-primary' : 'border border-primary bg-surface'}`}
                >
                  <Text
                    className={`font-inter-semibold text-label ${on ? 'text-white' : 'text-primary'}`}
                  >
                    {p}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {/* Virtual first, then in-person */}
          <View className="mt-4 flex-row gap-2 px-screen">
            <Pressable
              onPress={() => setMode('virtual')}
              className={`flex-1 items-center rounded-card py-3 ${mode === 'virtual' ? 'bg-primary' : 'border border-border bg-surface'}`}
            >
              <Text
                className={`font-inter-semibold text-caption ${mode === 'virtual' ? 'text-white' : 'text-text-secondary'}`}
              >
                💻 Virtual
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setMode('inperson')}
              className={`flex-1 items-center rounded-card py-3 ${mode === 'inperson' ? 'bg-primary' : 'border border-border bg-surface'}`}
            >
              <Text
                className={`font-inter-semibold text-caption ${mode === 'inperson' ? 'text-white' : 'text-text-secondary'}`}
              >
                📍 In-person (supervised)
              </Text>
            </Pressable>
          </View>

          <View className="mt-4 gap-3 px-screen">
            {opportunities.map((o) => (
              <OpportunityCard key={o.id} o={o} onPress={() => router.push('/opportunity')} />
            ))}
          </View>

          <Text className="mt-4 px-screen text-center font-inter text-label text-text-secondary">
            New opportunities are posted by our NGO partners every week.
          </Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
