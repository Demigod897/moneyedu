import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { colors } from '@/theme/tokens';

/**
 * Phone OTP (LearnDaan v2, v2-a screen 2). Two states — enter number → 4-digit code. The
 * bot-prevention sub-text reframes data collection as protecting the donation's integrity.
 *
 * NOTE: this is UI only. Real OTP send/verify needs an SMS provider (Twilio/MSG91) — deferred.
 */
export default function PhoneOtpScreen() {
  const router = useRouter();
  const [sent, setSent] = useState(false);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');

  const phoneDigits = phone.replace(/\D/g, '');

  return (
    <View className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView edges={['top', 'bottom']} style={{ flex: 1 }}>
        <View className="flex-row px-screen pt-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Back"
            hitSlop={8}
            onPress={() => (sent ? setSent(false) : router.back())}
            className="min-h-touch min-w-touch items-center justify-center active:opacity-60"
          >
            <Icon name="chevron-left" size={26} color={colors.textSecondary} />
          </Pressable>
        </View>

        <View className="flex-1 px-screen pt-3">
          <Text className="font-inter-extrabold text-heading text-text-primary">
            Verify your number
          </Text>
          <Text className="mt-2 font-inter text-body text-text-secondary">
            We use this to keep donations real. One person, one account, no bots.
          </Text>

          {!sent ? (
            <>
              <Text className="mt-8 font-inter-bold text-label uppercase tracking-wide text-text-secondary">
                Phone number
              </Text>
              <View
                className="mt-2 flex-row items-center gap-3 rounded-card bg-surface px-4"
                style={{ height: 56, borderWidth: 1.5, borderColor: colors.primary }}
              >
                <Text
                  className="font-inter-bold text-body text-text-primary"
                  style={{ paddingRight: 11, borderRightWidth: 1, borderRightColor: colors.border }}
                >
                  +91
                </Text>
                <TextInput
                  value={phone}
                  onChangeText={setPhone}
                  placeholder="98765 43210"
                  placeholderTextColor={colors.textSecondary}
                  keyboardType="phone-pad"
                  maxLength={11}
                  className="flex-1 font-inter text-body text-text-primary"
                  style={{ height: 56 }}
                />
              </View>
              <View className="mt-2 flex-row items-start gap-2">
                <Icon name="verified-user" size={15} color={colors.success} />
                <Text className="flex-1 font-inter text-label text-text-secondary">
                  We need this to prevent bots and ensure every donation is real.
                </Text>
              </View>

              <View className="mt-auto pb-2">
                <Button
                  label="Send OTP"
                  disabled={phoneDigits.length < 10}
                  onPress={() => setSent(true)}
                />
              </View>
            </>
          ) : (
            <>
              <Text className="mt-8 font-inter-bold text-label uppercase tracking-wide text-text-secondary">
                4-digit code sent to +91 {phone || '98765 43210'}
              </Text>
              <View className="mt-3 flex-row gap-3">
                {[0, 1, 2, 3].map((i) => (
                  <View
                    key={i}
                    className="h-14 w-[52px] items-center justify-center rounded-card"
                    style={{ borderWidth: 1.5, borderColor: code[i] ? colors.primary : colors.border }}
                  >
                    <Text className="font-inter-bold text-section text-text-primary">
                      {code[i] ?? ''}
                    </Text>
                  </View>
                ))}
              </View>
              <TextInput
                value={code}
                onChangeText={(t) => setCode(t.replace(/\D/g, '').slice(0, 4))}
                keyboardType="number-pad"
                maxLength={4}
                autoFocus
                style={{ position: 'absolute', opacity: 0, height: 1, width: 1 }}
              />
              <Text className="mt-4 font-inter text-caption text-text-secondary">
                Resend in <Text className="font-inter-bold text-text-primary">0:24</Text>
              </Text>

              <View className="mt-auto pb-2">
                <Button
                  label="Verify"
                  disabled={code.length < 4}
                  onPress={() => router.replace('/interests')}
                />
                <View className="mt-3 flex-row items-center justify-center gap-2">
                  <Icon name="lock" size={13} color={colors.textSecondary} />
                  <Text className="font-inter text-label text-text-secondary">
                    We never share your number. No spam, ever.
                  </Text>
                </View>
              </View>
            </>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}
