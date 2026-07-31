import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { INTERESTS, MAX_INTERESTS } from '@/data/onboarding';

/** Three-step onboarding progress dots (step is 1-indexed). */
function Dots({ step, total }: { step: number; total: number }) {
  return (
    <View className="flex-row items-center justify-center gap-2">
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          className={i + 1 === step ? 'rounded-pill bg-primary' : 'rounded-pill bg-border'}
          style={{ width: i + 1 === step ? 22 : 8, height: 8 }}
        />
      ))}
    </View>
  );
}

/**
 * Interest Picker (LearnDaan v2, onboarding step 2 of 3) — pick up to 3 interests that seed
 * the daily clip feed. Teal outline unselected, filled teal + check when selected.
 */
export default function InterestsScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (label: string) => {
    setSelected((prev) =>
      prev.includes(label)
        ? prev.filter((l) => l !== label)
        : prev.length >= MAX_INTERESTS
          ? prev
          : [...prev, label],
    );
  };

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <ScrollView
          contentContainerClassName="px-screen pb-4 pt-3"
          showsVerticalScrollIndicator={false}
        >
          <Dots step={2} total={3} />

          <Text className="mt-6 font-inter-extrabold text-heading text-text-primary">
            What do you want to learn?
          </Text>
          <Text className="mt-2 font-inter text-body text-text-secondary">
            Pick up to {MAX_INTERESTS}. We&apos;ll build your daily clip feed around these.
          </Text>

          <View className="mt-6 flex-row flex-wrap gap-3">
            {INTERESTS.map((it) => {
              const on = selected.includes(it.label);
              return (
                <Pressable
                  key={it.label}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  onPress={() => toggle(it.label)}
                  className={`min-h-touch flex-1 flex-row items-center justify-center gap-2 rounded-card border px-3 active:opacity-90 ${
                    on ? 'border-primary bg-primary' : 'border-primary bg-surface'
                  }`}
                  style={{ minWidth: '46%' }}
                >
                  <Text style={{ fontSize: 15 }}>{it.emoji}</Text>
                  <Text
                    numberOfLines={1}
                    className={`font-inter-semibold text-caption ${on ? 'text-white' : 'text-primary'}`}
                  >
                    {it.label}
                  </Text>
                  {on ? <Icon name="check" size={15} color="#FFFFFF" /> : null}
                </Pressable>
              );
            })}
          </View>

          <Text className="mt-4 text-center font-inter-bold text-caption text-accent">
            {selected.length} of {MAX_INTERESTS} selected
          </Text>
        </ScrollView>

        <View className="px-screen pb-2 pt-2">
          <Button
            label="Continue"
            disabled={selected.length === 0}
            onPress={() => router.replace('/meet-ngo')}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}
