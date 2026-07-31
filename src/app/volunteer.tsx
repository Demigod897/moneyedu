import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { hub } from '@/data/volunteer';
import { colors } from '@/theme/tokens';

const STEPS = [
  'Pick an opportunity from a verified NGO',
  'Complete a quick safety check (one-time)',
  'Teach, always alongside NGO staff',
];

function Stat({ value, label, teal }: { value: string; label: string; teal?: boolean }) {
  return (
    <View className="flex-1 items-center rounded-card border border-border bg-surface p-3">
      <Text
        className={`font-inter-extrabold ${teal ? 'text-primary' : 'text-text-primary'}`}
        style={{ fontSize: 15 }}
      >
        {value}
      </Text>
      <Text className="mt-1 text-center font-inter text-label text-text-secondary">{label}</Text>
    </View>
  );
}

/**
 * Volunteer Hub (LearnDaan v2). No ads anywhere in this flow. The safety card is the trust
 * anchor — shown with pride, never buried. "How it works" ends at "always alongside NGO staff".
 */
export default function VolunteerHubScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <View className="flex-row px-screen pt-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            hitSlop={8}
            onPress={() => router.back()}
            className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
          >
            <Icon name="chevron-left" size={26} color={colors.textSecondary} />
          </Pressable>
        </View>

        <ScrollView contentContainerClassName="px-screen pb-6" showsVerticalScrollIndicator={false}>
          <Text className="font-inter-extrabold text-heading text-text-primary">
            Give time, not just clips
          </Text>

          <LinearGradient
            colors={['#0F766E', '#0C5F58'] as const}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{ marginTop: 16, borderRadius: 16, padding: 17 }}
          >
            <Text className="font-inter-bold text-body text-white">
              You&apos;ve funded {hub.fundedLabel}. Now teach what you know.
            </Text>
            <Text className="mt-2 font-inter text-caption text-white/85">
              Volunteer to teach art, spoken English, or math, online or at a supervised learning
              centre near you.
            </Text>
          </LinearGradient>

          <View className="mt-4 flex-row gap-3">
            <Stat value={String(hub.hoursTaught)} label="hours taught" teal />
            <Stat value={String(hub.sessions)} label="sessions" />
            <Stat value={hub.skills} label="your skills" />
          </View>

          <Text className="mt-section font-inter-bold text-section text-text-primary">
            How it works
          </Text>
          <View className="mt-3 gap-3">
            {STEPS.map((s, i) => (
              <View key={s} className="flex-row items-center gap-3">
                <View className="h-7 w-7 items-center justify-center rounded-pill bg-teal-soft">
                  <Text className="font-inter-extrabold text-primary text-caption">
                    {i + 1}
                  </Text>
                </View>
                <Text className="flex-1 font-inter-medium text-caption text-text-primary">{s}</Text>
              </View>
            ))}
          </View>

          {/* Safety anchor */}
          <View className="mt-4 flex-row gap-3 rounded-card border border-teal-line bg-teal-soft p-card">
            <Icon name="shield" size={22} color={colors.primary} />
            <Text className="flex-1 font-inter text-caption" style={{ color: '#0F4F49', lineHeight: 19 }}>
              Every session is supervised by trained NGO staff. You&apos;re never alone with a child.
              All volunteers are background-verified.
            </Text>
          </View>

          <View className="mt-4">
            <Button label="Browse opportunities" onPress={() => router.push('/opportunities')} />
          </View>
          <Pressable accessibilityRole="button" className="mt-3 items-center py-1 active:opacity-60">
            <Text className="font-inter-semibold text-caption text-cta">
              Volunteering with your company? Enter team code
            </Text>
          </Pressable>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
