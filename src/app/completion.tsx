import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { communityImpact } from '@/data/impact';
import { getNextClip } from '@/data/clips';
import { colors } from '@/theme/tokens';

/**
 * Completion screen — a subtle celebration shown after a clip finishes.
 *
 * LEGAL (see CLAUDE.md): "You unlocked a donation!" (no per-clip ₹, never "earn"); the
 * impact stat is collective and auditable, sourced from `@/data/impact`.
 */
export default function CompletionScreen() {
  const { clipId } = useLocalSearchParams<{ clipId: string }>();
  const router = useRouter();

  const nextClip = getNextClip(clipId ?? '');
  const learners = communityImpact.learnersThisMonth.toLocaleString('en-IN');

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>

      {/* Close → Home */}
      <View className="flex-row justify-end px-screen pt-stack-sm">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          hitSlop={8}
          onPress={() => router.replace('/')}
          className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
        >
          <Icon name="close" size={26} color={colors.textSecondary} />
        </Pressable>
      </View>

      <View className="flex-1 justify-center px-screen">
        {/* Celebration */}
        <View className="w-full items-center">
          <View className="h-24 w-24 items-center justify-center rounded-pill bg-accent">
            <Icon name="favorite" size={44} color="#FFFFFF" />
          </View>
          <Text className="mt-section w-full text-center font-inter-bold text-heading text-text-primary">
            You unlocked a donation!
          </Text>
          <Text className="mt-2 w-full text-center font-inter text-body text-text-secondary">
            Your learning helps fund children&apos;s education through our NGO partners.
          </Text>
        </View>

        {/* Collective community impact stat */}
        <View className="mt-section w-full rounded-card border border-border bg-surface p-card">
          <View className="flex-row items-center gap-2">
            <Icon name="volunteer-activism" size={18} color={colors.success} />
            <Text className="font-inter-semibold text-caption text-text-primary">
              Community Impact · {communityImpact.month}
            </Text>
          </View>
          <Text className="mt-2 font-inter text-body text-text-secondary">
            This month, <Text className="font-inter-bold text-text-primary">{learners} learners</Text>{' '}
            helped fund{' '}
            <Text className="font-inter-bold text-text-primary">
              {communityImpact.schoolSupplyKitsFunded} school supply kits
            </Text>
            .
          </Text>
        </View>
      </View>

      {/* Actions */}
      <View className="gap-3 px-screen pb-stack-md">
        <Button
          label="Watch Next Clip"
          onPress={() => router.replace({ pathname: '/clip/[id]', params: { id: nextClip.id } })}
        />
        <Button
          label="See Community Impact"
          variant="secondary"
          onPress={() => router.replace('/impact')}
        />
        </View>
      </SafeAreaView>
    </View>
  );
}
