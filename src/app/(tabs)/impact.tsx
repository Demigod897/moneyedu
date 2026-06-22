import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { SectionHeading } from '@/components/SectionHeading';
import { StatTile } from '@/components/StatTile';
import { communityImpact, ngoStory, transparency } from '@/data/impact';
import { useProgress } from '@/lib/progress';
import { colors } from '@/theme/tokens';

const FILL = { width: '100%', height: '100%' } as const;

const HOW_IT_WORKS: { icon: IconName; text: string }[] = [
  { icon: 'play-circle-outline', text: 'Watch and complete free educational clips.' },
  {
    icon: 'volunteer-activism',
    text: 'Completed clips grow a shared monthly donation pool, funded by corporate CSR partners.',
  },
  {
    icon: 'school',
    text: 'The pool is disbursed to verified NGOs funding children’s education.',
  },
];

/**
 * Community Impact Dashboard (Tier 2). All figures are collective and auditable; the only
 * per-user number is a non-monetary clip count (CLAUDE.md). NGO partner names stay
 * placeholders until written permission is on file.
 */
export default function ImpactScreen() {
  const router = useRouter();
  const { data: progress } = useProgress();
  const completed = Object.values(progress ?? {}).filter((p) => p.completed).length;

  const learners = communityImpact.learnersThisMonth.toLocaleString('en-IN');
  const clips = communityImpact.clipsCompletedThisMonth.toLocaleString('en-IN');

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          contentContainerClassName="px-screen pb-section pt-stack-sm"
          showsVerticalScrollIndicator={false}
        >
          <Text className="font-inter-bold text-heading text-text-primary">Community Impact</Text>
          <Text className="mt-1 font-inter text-body text-text-secondary">
            {communityImpact.month}
          </Text>

          {/* Collective pool — auditable figure */}
          <View className="mt-section rounded-card bg-primary p-stack-lg">
            <Text className="font-inter-medium text-label uppercase tracking-wide text-white/70">
              Total community value
            </Text>
            <Text className="mt-1 font-inter-bold text-heading text-white">
              {transparency.poolTotalLabel}
            </Text>
            <Text className="mt-1 font-inter text-caption text-white/80">
              Unlocked by {learners} learners in {communityImpact.month}
            </Text>
            <View className="mt-3 flex-row items-center gap-1.5">
              <Icon name="verified" size={16} color="#FFFFFF" />
              <Text className="font-inter text-label text-white/90">
                Disbursed to verified NGO partners
              </Text>
            </View>
          </View>

          {/* Aggregate stats */}
          <View className="mt-4 flex-row gap-4">
            <StatTile icon="play-circle-outline" value={clips} label="Clips completed this month" />
            <StatTile
              icon="inventory-2"
              value={String(communityImpact.schoolSupplyKitsFunded)}
              label="School supply kits funded"
            />
          </View>

          {/* User's own clip count — non-monetary */}
          <View className="mt-4 rounded-card border border-border bg-surface p-card">
            <Text className="font-inter-semibold text-section text-text-primary">Your learning</Text>
            <Text className="mt-1 font-inter text-body text-text-secondary">
              {completed > 0
                ? `You've completed ${completed} ${completed === 1 ? 'clip' : 'clips'} so far. Every clip you finish adds to the community total.`
                : 'Watch your first clip to add to the community total.'}
            </Text>
          </View>

          {/* How it works */}
          <View className="mt-section">
            <SectionHeading title="How it works" />
            <View className="gap-3">
              {HOW_IT_WORKS.map((step, i) => (
                <View
                  key={step.icon}
                  className="flex-row items-center gap-3 rounded-card border border-border bg-surface p-card"
                >
                  <View className="h-10 w-10 items-center justify-center rounded-pill bg-muted">
                    <Icon name={step.icon} size={20} color={colors.primary} />
                  </View>
                  <Text className="flex-1 font-inter text-caption text-text-primary">
                    <Text className="font-inter-bold">{i + 1}. </Text>
                    {step.text}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* One NGO story */}
          <View className="mt-section">
            <SectionHeading title="Impact story" />
            <View className="overflow-hidden rounded-card border border-border bg-surface">
              <View className="aspect-video w-full bg-muted">
                <Image
                  style={FILL}
                  source={{ uri: ngoStory.imageUrl }}
                  contentFit="cover"
                  transition={200}
                  accessibilityIgnoresInvertColors
                />
              </View>
              <View className="p-card">
                <View className="flex-row items-center gap-1.5">
                  <Icon name="verified" size={14} color={colors.success} />
                  <Text className="font-inter-medium text-label text-text-secondary">
                    {ngoStory.partnerName}
                  </Text>
                </View>
                <Text className="mt-1.5 font-inter-semibold text-section text-text-primary">
                  {ngoStory.title}
                </Text>
                <Text className="mt-1 font-inter text-caption text-text-secondary">
                  {ngoStory.body}
                </Text>
              </View>
            </View>
          </View>

          {/* Transparency link */}
          <View className="mt-section">
            <Button
              label="View transparency & audit trail"
              variant="secondary"
              onPress={() => router.push('/transparency')}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
