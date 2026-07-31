import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon, type IconName } from '@/components/Icon';
import { inr } from '@/data/campaigns';
import { clipDonation, getClip, getNextClip } from '@/data/clips';
import { getQuiz } from '@/data/quizzes';
import { colors } from '@/theme/tokens';

const RED = '#DC2626';

/**
 * Quiz Gate (LearnDaan v2) — one question stands between finishing a clip and the donation
 * being counted (fraud prevention framed as a learning check). No skip, no timer.
 *
 * LEGAL/UX (CLAUDE.md): correct → Donation Unlocked; wrong is "not this time", never a
 * punishment; wording is "unlock/queued", never "earn".
 */
export default function QuizScreen() {
  const { clipId } = useLocalSearchParams<{ clipId: string }>();
  const router = useRouter();

  const clip = getClip(clipId);
  const quiz = getQuiz(clipId);
  const donation = clip ? clipDonation(clip) : 20;
  const nextClip = getNextClip(clipId ?? '');

  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = answered && selected === quiz.correct;

  const onSelect = (i: number) => {
    if (answered) return;
    setSelected(i);
    if (i === quiz.correct) {
      setTimeout(() => router.replace({ pathname: '/completion', params: { clipId } }), 900);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ title: 'Quick check', headerTintColor: colors.primary }} />
      <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
        <ScrollView
          contentContainerClassName="px-screen pb-section pt-4"
          showsVerticalScrollIndicator={false}
        >
          {/* Donation-at-stake banner */}
          <View className="items-center rounded-card border border-amber-line bg-amber-soft px-card py-3">
            <Text className="font-inter-semibold text-body text-text-primary">
              <Text className="font-inter-bold text-accent">{inr(donation)}</Text> is one answer
              away 🎯
            </Text>
          </View>

          <Text className="mt-4 font-inter-medium text-caption text-text-secondary">
            Quick check · 1 question
          </Text>

          {/* Question */}
          <View className="mt-2 rounded-card border border-border bg-surface p-card">
            <Text className="font-inter-semibold text-section text-text-primary">
              {quiz.question}
            </Text>
          </View>

          {/* Options */}
          <View className="mt-4 gap-3">
            {quiz.options.map((opt, i) => {
              const isRight = i === quiz.correct;
              const isChosen = i === selected;
              const showRight = answered && isRight;
              const showWrong = answered && isChosen && !isRight;

              let container = 'border-border bg-surface';
              let letterBg = 'bg-muted';
              let letterText = 'text-text-secondary';
              if (showRight) {
                container = 'border-success bg-success/10';
                letterBg = 'bg-success';
                letterText = 'text-white';
              } else if (showWrong) {
                container = 'bg-surface';
              } else if (answered) {
                container = 'border-border bg-surface opacity-60';
              }

              const trailing: IconName | null = showRight
                ? 'check-circle'
                : showWrong
                  ? 'cancel'
                  : null;

              return (
                <Pressable
                  key={i}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isChosen, disabled: answered }}
                  disabled={answered}
                  onPress={() => onSelect(i)}
                  className={`min-h-touch flex-row items-center gap-3 rounded-card border px-4 py-3 ${container} ${answered ? '' : 'active:opacity-90'}`}
                  style={showWrong ? { borderColor: RED } : undefined}
                >
                  <View
                    className={`h-7 w-7 items-center justify-center rounded-pill ${letterBg}`}
                    style={showWrong ? { backgroundColor: RED } : undefined}
                  >
                    <Text
                      className={`font-inter-bold ${showWrong ? 'text-white' : letterText}`}
                      style={{ fontSize: 13 }}
                    >
                      {String.fromCharCode(65 + i)}
                    </Text>
                  </View>
                  <Text className="flex-1 font-inter-medium text-caption text-text-primary">
                    {opt}
                  </Text>
                  {trailing ? (
                    <Icon name={trailing} size={20} color={showWrong ? RED : colors.success} />
                  ) : null}
                </Pressable>
              );
            })}
          </View>

          <Text className="mt-4 font-inter text-label text-text-secondary">
            Answer from the clip you just watched — no pressure, you can retry with the next clip.
          </Text>

          {/* Correct → auto-advances; Wrong → encouraging message + move on */}
          {isCorrect ? (
            <View className="mt-4 flex-row items-center gap-2 rounded-card border border-success/30 bg-success/10 p-card">
              <Icon name="check-circle" size={18} color={colors.success} />
              <Text className="flex-1 font-inter-semibold text-caption text-text-primary">
                Correct! Unlocking your contribution…
              </Text>
            </View>
          ) : answered ? (
            <View className="mt-4 rounded-card border border-border bg-surface p-card">
              <Text className="font-inter-semibold text-caption text-text-primary">
                Good try! The donation needs a correct answer — the next clip is waiting.
              </Text>
              <View className="mt-3">
                <Button
                  label="Try the next clip →"
                  onPress={() =>
                    router.replace({ pathname: '/clip/[id]', params: { id: nextClip.id } })
                  }
                />
              </View>
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
