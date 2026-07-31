import { useRouter } from 'expo-router';
import { type ReactNode, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon, type IconName } from '@/components/Icon';
import { useAuth } from '@/lib/auth';
import { colors } from '@/theme/tokens';

// Placeholder lifetime stats — backend-driven in production (per-user ₹ uses "generated").
const STATS = { generated: '₹1,470', clips: '49', volunteerHrs: '12', streak: '7' };

function initials(name: string | undefined, email: string | undefined): string {
  const source = name?.trim() || email?.trim() || '';
  if (!source) return '?';
  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return source.slice(0, 2).toUpperCase();
}

function StatCell({ value, label, amber, teal, divider }: {
  value: string;
  label: string;
  amber?: boolean;
  teal?: boolean;
  divider?: boolean;
}) {
  const color = amber ? 'text-accent' : teal ? 'text-primary' : 'text-text-primary';
  return (
    <View className={`flex-1 items-center ${divider ? 'border-x border-border' : ''}`}>
      <Text className={`font-inter-extrabold ${color}`} style={{ fontSize: 15 }}>
        {value}
      </Text>
      <Text className="mt-1 font-inter text-label text-text-secondary">{label}</Text>
    </View>
  );
}

function Row({ label, onPress, right }: { label: string; onPress?: () => void; right?: ReactNode }) {
  const content = (
    <>
      <Text className="flex-1 font-inter-medium text-body text-text-primary">{label}</Text>
      {right ?? <Icon name="chevron-right" size={18} color={colors.textSecondary} />}
    </>
  );
  return onPress ? (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="min-h-touch flex-row items-center border-b border-border py-4 last:border-b-0 active:opacity-70"
    >
      {content}
    </Pressable>
  ) : (
    <View className="min-h-touch flex-row items-center border-b border-border py-4 last:border-b-0">
      {content}
    </View>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="mt-6">
      <Text className="mb-2 font-inter-bold text-label uppercase tracking-wide text-text-secondary">
        {title}
      </Text>
      <View className="rounded-card border border-border bg-surface px-card">{children}</View>
    </View>
  );
}

/**
 * Profile & Settings (LearnDaan v2). Verified-Teacher badge, lifetime stat strip (incl.
 * volunteer hours), referral, and grouped settings incl. a Volunteering group. Per-user ₹
 * uses "generated"; nothing here says "earned"/"donated".
 */
export default function ProfileScreen() {
  const router = useRouter();
  const { session, signOut } = useAuth();
  const [loading, setLoading] = useState(false);

  const fullName = session?.user.user_metadata?.full_name;
  const name = (typeof fullName === 'string' ? fullName : undefined) ?? 'LearnDaan learner';
  const email = session?.user.email;

  const onSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
    } finally {
      setLoading(false);
    }
  };

  const verifiedPill = (
    <View className="flex-row items-center gap-1 rounded-pill bg-success/10 px-2 py-1">
      <Icon name="verified" size={11} color={colors.success} />
      <Text className="font-inter-bold text-success text-label">
        Verified
      </Text>
    </View>
  );
  const toggleOn = (
    <View className="h-6 w-11 justify-center rounded-pill bg-primary">
      <View className="absolute right-1 h-5 w-5 rounded-pill bg-white" />
    </View>
  );

  const pref: { label: string; icon?: IconName; onPress?: () => void }[] = [
    { label: 'Interests', onPress: () => router.push('/interests') },
    { label: 'Notification settings' },
    { label: 'Language' },
  ];

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView
          contentContainerClassName="px-screen pb-section pt-3"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View className="flex-row items-center gap-3">
            <View className="h-16 w-16 items-center justify-center rounded-pill bg-primary">
              <Text className="font-inter-extrabold text-section text-white">
                {initials(fullName as string | undefined, email ?? undefined)}
              </Text>
            </View>
            <View className="flex-1">
              <Text className="font-inter-extrabold text-heading text-text-primary" numberOfLines={1}>
                {name}
              </Text>
              <View className="mt-1 flex-row items-center gap-2">
                <Text className="font-inter text-label text-text-secondary">Joined Jan 2026</Text>
                <View className="flex-row items-center gap-1 rounded-pill bg-teal-soft px-2 py-1">
                  <Text className="font-inter-bold text-primary text-label">
                    Verified Teacher ✓
                  </Text>
                </View>
              </View>
            </View>
            <Icon name="edit" size={18} color={colors.textSecondary} />
          </View>

          {/* Lifetime stat strip */}
          <View className="mt-4 flex-row rounded-card border border-border bg-surface py-3">
            <StatCell value={STATS.generated} label="generated" amber />
            <StatCell value={STATS.clips} label="clips" divider />
            <StatCell value={STATS.volunteerHrs} label="volunteer hrs" teal divider />
            <StatCell value={STATS.streak} label="day streak" />
          </View>

          {/* Referral */}
          <View className="mt-4 rounded-card border border-amber-line bg-amber-soft p-card">
            <Text className="font-inter-semibold text-caption text-text-primary">
              Invite a friend → <Text className="text-accent">₹50 bonus donation</Text> when they
              finish their first clip
            </Text>
            <View className="mt-3 flex-row items-center justify-center gap-2 rounded-pill bg-accent py-3">
              <Icon name="share" size={15} color="#FFFFFF" />
              <Text className="font-inter-bold text-caption text-white">Share invite link</Text>
            </View>
          </View>

          {/* Preferences */}
          <Group title="Preferences">
            {pref.map((r) => (
              <Row key={r.label} label={r.label} onPress={r.onPress} />
            ))}
          </Group>

          {/* Volunteering */}
          <Group title="Volunteering">
            <Row label="My volunteer profile" onPress={() => router.push('/volunteer')} />
            <Row label="Verification status" right={verifiedPill} />
            <Row label="Upcoming sessions" />
            <Row label="Child-protection code of conduct" />
          </Group>

          {/* Trust & Data */}
          <Group title="Trust & Data">
            <Row label="Public ledger" onPress={() => router.push('/transparency')} />
            <Row label="My donation receipts" />
            <Row label="Leaderboard visibility" right={toggleOn} />
            <Row label="Privacy policy" />
          </Group>

          {/* Sign out */}
          <Pressable
            accessibilityRole="button"
            disabled={loading}
            onPress={session ? onSignOut : () => router.replace('/sign-in')}
            className="mt-6 items-center py-1 active:opacity-60"
          >
            <Text className="font-inter-bold text-caption" style={{ color: '#DC2626' }}>
              {session ? 'Sign out' : 'Sign in'}
            </Text>
          </Pressable>
          <Text className="mt-2 text-center font-inter text-label text-text-secondary">v2.4.1</Text>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
