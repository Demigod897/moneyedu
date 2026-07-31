import { Image } from 'expo-image';
import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { ONBOARD_NGOS, type OnboardNgo } from '@/data/onboarding';
import { colors } from '@/theme/tokens';

const FILL = { width: '100%', height: '100%' } as const;

/** Onboarding progress dots (step 3 of 3). */
function StepDots() {
  return (
    <View className="flex-row items-center justify-center gap-2">
      {[1, 2, 3].map((i) => (
        <View
          key={i}
          className={i === 3 ? 'rounded-pill bg-primary' : 'rounded-pill bg-border'}
          style={{ width: i === 3 ? 22 : 8, height: 8 }}
        />
      ))}
    </View>
  );
}

function NgoCard({ ngo, width }: { ngo: OnboardNgo; width: number }) {
  return (
    <View style={{ width }} className="px-screen">
      <View className="overflow-hidden rounded-card border border-border bg-surface">
        <View className="h-40 w-full bg-muted">
          <Image
            style={FILL}
            source={{ uri: ngo.imageUrl }}
            contentFit="cover"
            transition={200}
            accessibilityIgnoresInvertColors
          />
        </View>
        <View className="p-card">
          <View className="-mt-8 mb-2 h-12 w-12 items-center justify-center rounded-pill border-2 border-surface bg-teal-soft">
            <Text className="font-inter-extrabold text-primary text-label">
              {ngo.initials}
            </Text>
          </View>
          <Text className="font-inter-bold text-section text-text-primary">{ngo.name}</Text>
          <View className="mt-2 flex-row items-center gap-2 self-start rounded-pill bg-success/10 px-3 py-1">
            <Icon name="verified" size={13} color={colors.success} />
            <Text className="font-inter-bold text-success text-label">
              Verified NGO · 80G Registered
            </Text>
          </View>
          <Text className="mt-3 font-inter text-caption text-text-secondary">{ngo.impact}</Text>
          <View className="mt-3 flex-row gap-3">
            <Text
              className="flex-1 rounded-button bg-teal-soft p-3 font-inter-medium text-primary"
              style={{ fontSize: 11, lineHeight: 16 }}
            >
              {ngo.chip1}
            </Text>
            <Text
              className="flex-1 rounded-button bg-amber-soft p-3 font-inter-medium"
              style={{ fontSize: 11, lineHeight: 16, color: '#B45309' }}
            >
              {ngo.chip2}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

/**
 * Meet Your NGO (LearnDaan v2, onboarding step 3 of 3) — a swipeable carousel of the verified
 * NGOs the user's clips will fund. Each card: photo, logo chip, name, 80G verified badge,
 * impact line, and two rupee-equivalence chips (concrete, per CLAUDE.md).
 */
export default function MeetNgoScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const [active, setActive] = useState(0);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    setActive(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <View className="px-screen pt-3">
          <StepDots />
        </View>
        <Text className="mt-6 px-screen font-inter-extrabold text-heading text-text-primary">
          Meet who you&apos;ll be helping
        </Text>

        <View className="flex-1 justify-center">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onScrollEnd}
          >
            {ONBOARD_NGOS.map((ngo) => (
              <NgoCard key={ngo.id} ngo={ngo} width={width} />
            ))}
          </ScrollView>

          <View className="mt-4 flex-row justify-center gap-2">
            {ONBOARD_NGOS.map((ngo, i) => (
              <View
                key={ngo.id}
                className={i === active ? 'rounded-pill bg-primary' : 'rounded-pill bg-border'}
                style={{ width: i === active ? 20 : 8, height: 8 }}
              />
            ))}
          </View>
        </View>

        <View className="px-screen pb-2">
          <Text className="mb-3 font-inter text-label text-text-secondary">
            Your first 5 clips will fund this program. You can explore other campaigns later.
          </Text>
          <Button label="Let's Go 🎉" onPress={() => router.replace('/')} />
        </View>
      </SafeAreaView>
    </View>
  );
}
