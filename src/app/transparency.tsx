import { Stack } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { Icon } from '@/components/Icon';
import { transparency } from '@/data/impact';
import { colors } from '@/theme/tokens';

/**
 * Public Transparency page (Tier 2, web route): current pool total, NGO/CSR partners, and
 * last disbursement date. Every figure is auditable; partners are listed by name only once
 * written permission is on file (CLAUDE.md). No per-user data here.
 */
export default function TransparencyScreen() {
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="px-screen pb-section pt-section"
      showsVerticalScrollIndicator={false}
    >
      <Stack.Screen options={{ title: 'Transparency', headerTintColor: colors.primary }} />

      <Text className="font-inter text-body text-text-secondary">
        Every figure below is reconciled against partner records and updated each month.
      </Text>

      {/* Current pool */}
      <View className="mt-section rounded-card bg-primary p-stack-lg">
        <Text className="font-inter-medium text-label uppercase tracking-wide text-white/70">
          Current donation pool · {transparency.poolMonth}
        </Text>
        <Text className="mt-1 font-inter-bold text-heading text-white">
          {transparency.poolTotalLabel}
        </Text>
        <View className="mt-3 flex-row items-center gap-1.5">
          <Icon name="event-available" size={16} color="#FFFFFF" />
          <Text className="font-inter text-label text-white/90">
            Last disbursed on {transparency.lastDisbursementDate}
          </Text>
        </View>
      </View>

      {/* Partners */}
      <Text className="mt-section font-inter-semibold text-section text-text-primary">
        Partners
      </Text>
      <View className="mt-3 gap-3">
        {transparency.partners.map((partner) => (
          <View
            key={partner.id}
            className="flex-row items-center gap-3 rounded-card border border-border bg-surface p-card"
          >
            <View className="h-10 w-10 items-center justify-center rounded-pill bg-muted">
              <Icon name="handshake" size={20} color={colors.primary} />
            </View>
            <Text className="flex-1 font-inter text-body text-text-primary">{partner.name}</Text>
          </View>
        ))}
      </View>

      {/* Audit note */}
      <View className="mt-section flex-row items-start gap-2 rounded-card border border-border bg-surface p-card">
        <Icon name="lock" size={18} color={colors.textSecondary} />
        <Text className="flex-1 font-inter text-caption text-text-secondary">
          {transparency.note}
        </Text>
      </View>
    </ScrollView>
  );
}
