import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { colors } from '@/theme/tokens';

const CLAUSES = [
  'I will never meet or contact a child one-on-one or privately',
  'I will always work under the supervision of NGO staff',
  'I will never share personal contact details with a child',
  'I will never photograph children without NGO permission',
  'I will report any safety concern to the NGO immediately',
  'I understand LearnDaan and the NGO may remove me for any breach',
];

function Header({ title, step, onBack }: { title: string; step: number; onBack?: () => void }) {
  return (
    <View className="px-screen pt-2">
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          hitSlop={8}
          onPress={onBack}
          className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
        >
          <Icon name="chevron-left" size={26} color={colors.textSecondary} />
        </Pressable>
      ) : (
        <View className="h-touch" />
      )}
      <View className="flex-row items-baseline justify-between">
        <Text className="flex-1 font-inter-extrabold text-section text-text-primary">{title}</Text>
        <Text className="font-inter text-label text-text-secondary">Step {step} of 3</Text>
      </View>
    </View>
  );
}

/**
 * Safeguarding Gate (LearnDaan v2) — the product-enforced, un-skippable safety check for
 * volunteering with children. Verification → Code of Conduct (all clauses must be checked) →
 * NGO Confirmation. "Never one-on-one, never unsupervised" appears again here (CLAUDE.md).
 */
export default function SafeguardScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  // First three pre-checked to mirror the flow; all six required to sign.
  const [checked, setChecked] = useState([true, true, true, false, false, false]);
  const allChecked = checked.every(Boolean);

  const toggle = (i: number) =>
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        {step === 1 ? (
          <>
            <Header title="One-time safety check" step={1} onBack={() => router.back()} />
            <ScrollView contentContainerClassName="px-screen pb-6 pt-3" showsVerticalScrollIndicator={false}>
              <Text className="font-inter text-caption text-text-secondary">
                Because you&apos;ll be working with children, we verify every volunteer. This takes
                about 5 minutes and keeps kids safe.
              </Text>
              <View className="mt-4 rounded-card border border-border bg-surface p-card">
                <Text className="font-inter-bold text-caption text-text-primary">Government ID</Text>
                <View className="mt-2 h-[70px] items-center justify-center gap-1 rounded-button border border-dashed border-border">
                  <Icon name="photo-camera" size={20} color={colors.textSecondary} />
                  <Text className="font-inter text-label text-text-secondary">
                    Upload Aadhaar / PAN
                  </Text>
                </View>
                <Text className="mt-4 font-inter-bold text-caption text-text-primary">
                  Selfie verification
                </Text>
                <Text className="mt-1 font-inter text-label text-text-secondary">
                  Take a live selfie to match your ID
                </Text>
                <View className="mt-4 gap-3">
                  {['Riya Sharma', '+91 98765 43210', 'Hyderabad'].map((f) => (
                    <View key={f} className="rounded-button bg-muted px-3 py-3">
                      <Text className="font-inter text-caption text-text-secondary">{f}</Text>
                    </View>
                  ))}
                </View>
              </View>
              <Text className="mt-3 font-inter text-label text-text-secondary">
                Your documents are verified securely and never shared publicly.
              </Text>
              <View className="mt-4">
                <Button label="Submit for verification" onPress={() => setStep(2)} />
              </View>
            </ScrollView>
          </>
        ) : step === 2 ? (
          <>
            <Header title="Child Protection Code of Conduct" step={2} onBack={() => setStep(1)} />
            <ScrollView contentContainerClassName="px-screen pb-6 pt-3" showsVerticalScrollIndicator={false}>
              <View className="rounded-card border border-border bg-surface p-card">
                {CLAUSES.map((c, i) => (
                  <Pressable
                    key={c}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: checked[i] }}
                    onPress={() => toggle(i)}
                    className="flex-row items-start gap-3 py-3 active:opacity-70"
                  >
                    <View
                      className={`mt-1 h-[18px] w-[18px] items-center justify-center rounded-button ${
                        checked[i] ? 'bg-primary' : 'border-2 border-border'
                      }`}
                    >
                      {checked[i] ? <Icon name="check" size={12} color="#FFFFFF" /> : null}
                    </View>
                    <Text className="flex-1 font-inter text-caption text-text-primary">{c}</Text>
                  </Pressable>
                ))}
              </View>
              <Text className="mt-3 font-inter text-label text-text-secondary">
                All boxes must be checked to continue.
              </Text>
              <View className="mt-4 rounded-card bg-muted p-3">
                <Text className="font-inter-bold text-label uppercase tracking-wide text-text-secondary">
                  Type full name to sign
                </Text>
                <Text className="mt-2 font-inter-semibold text-caption text-text-primary">
                  Riya Sharma
                </Text>
                <Text className="mt-1 font-inter text-label text-text-secondary">
                  Dated 14 July 2026
                </Text>
              </View>
              <View className="mt-4">
                <Button label="I agree & sign" disabled={!allChecked} onPress={() => setStep(3)} />
              </View>
            </ScrollView>
          </>
        ) : (
          <View className="flex-1 items-center justify-center px-screen">
            <View className="h-16 w-16 items-center justify-center rounded-pill bg-success">
              <Icon name="check" size={34} color="#FFFFFF" />
            </View>
            <Text className="mt-4 font-inter-extrabold text-heading text-text-primary">
              You&apos;re verified! 🎉
            </Text>
            <Text className="mt-2 text-center font-inter text-caption text-text-secondary">
              Pratham will confirm your first session and send joining details. You&apos;ll teach
              alongside their staff.
            </Text>
            <View className="mt-4 w-full gap-3 rounded-card border border-border bg-surface p-card">
              <View className="flex-row items-center gap-2">
                <Icon name="check-circle" size={15} color={colors.success} />
                <Text className="font-inter-medium text-caption text-text-primary">
                  Verification ✓
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Icon name="check-circle" size={15} color={colors.success} />
                <Text className="font-inter-medium text-caption text-text-primary">
                  Code of conduct ✓
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <Icon name="schedule" size={15} color="#B45309" />
                <Text className="font-inter-medium text-caption" style={{ color: '#B45309' }}>
                  Awaiting NGO confirmation ⏳
                </Text>
              </View>
            </View>
            <View className="mt-6 w-full">
              <Button label="View my volunteer dashboard" onPress={() => router.replace('/volunteer')} />
            </View>
          </View>
        )}
      </SafeAreaView>
    </View>
  );
}
